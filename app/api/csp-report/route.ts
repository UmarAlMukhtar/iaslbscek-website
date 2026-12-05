const maxReportBytes = 8_192;

const directives = new Set([
  "base-uri", "child-src", "connect-src", "default-src", "font-src",
  "form-action", "frame-ancestors", "frame-src", "img-src", "manifest-src",
  "media-src", "object-src", "script-src", "script-src-attr", "script-src-elem",
  "style-src", "style-src-attr", "style-src-elem", "worker-src",
]);

export async function POST(request: Request): Promise<Response> {
  const mediaType = request.headers.get("content-type")?.split(";", 1)[0].trim().toLowerCase();
  if (mediaType !== "application/csp-report") {
    return new Response(null, { status: 415 });
  }

  const reader = request.body?.getReader();
  if (!reader) return new Response(null, { status: 400 });

  try {
    const decoder = new TextDecoder();
    let receivedBytes = 0;
    let text = "";
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      receivedBytes += value.byteLength;
      if (receivedBytes > maxReportBytes) {
        void reader.cancel().catch(() => {});
        return new Response(null, { status: 413 });
      }
      text += decoder.decode(value, { stream: true });
    }

    const payload: unknown = JSON.parse(text + decoder.decode());
    if (!payload || typeof payload !== "object" || !("csp-report" in payload)) {
      return new Response(null, { status: 400 });
    }

    const report = payload["csp-report"];
    if (report && typeof report === "object" && "effective-directive" in report) {
      const directive = report["effective-directive"];
      if (typeof directive === "string" && directives.has(directive)) {
        console.info("CSP report", { directive, disposition: "report" });
      }
    }
    return new Response(null, { status: 204 });
  } catch {
    return new Response(null, { status: 400 });
  } finally {
    reader.releaseLock();
  }
}
