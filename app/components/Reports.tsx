import { FileText } from "lucide-react";

const reports = [
  {
    title: "Inauguration Ceremony",
    date: "2025-10-17",
    dateLabel: "17 October 2025",
    pdfUrl: "/reports/2025/inauguration-ceremony.pdf",
    pdfSize: "1.8 MB",
    summary:
      "The IEEE Industry Applications Society Student Branch Chapter at LBS College of Engineering, Kasaragod, formally launched. The inaugural keynote introduced students to IEEE IAS conferences, volunteering, and chapter and membership development opportunities.",
  },
  {
    title: "Onam Tech-Fusion",
    date: "2025-08-25",
    dateLabel: "25 August 2025",
    pdfUrl: "/reports/2025/Onam_Tech_Fusion_2025_Report.pdf",
    pdfSize: "2.1 MB",
    summary:
      "At least 60 students from several departments took part at the SDPK Lab. The event combined an industrial awareness quiz, a circuit troubleshooting challenge, and a competition to design digital pookkalams using AI.",
  },
] as const;

export default function Reports() {
  return (
    <section
      aria-labelledby="reports-heading"
      id="reports"
      className="scroll-mt-24 bg-white px-6 py-16 sm:py-24 md:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <h2 id="reports-heading" className="text-4xl leading-tight font-black tracking-tight sm:text-5xl">
          Event Reports
        </h2>
        <h3 className="mt-8 text-xl font-bold">2025</h3>

        <ul className="mt-4 grid gap-4 lg:grid-cols-2">
          {reports.map((report) => (
            <li key={report.pdfUrl} className="flex flex-col items-start gap-4 rounded-lg border border-charcoal/15 bg-background p-5 sm:p-8">
              <div>
                <time dateTime={report.date} className="text-sm text-charcoal/75">
                  {report.dateLabel}
                </time>
                <h4 className="mt-1 text-xl font-bold sm:text-2xl">{report.title}</h4>
              </div>
              <p className="flex-1 leading-relaxed text-charcoal/85">{report.summary}</p>
              <a
                className="inline-flex min-h-11 items-center gap-2 rounded bg-charcoal px-4 py-2 text-sm font-semibold text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-charcoal"
                href={report.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FileText aria-hidden="true" className="size-4 shrink-0" />
                <span>
                  Open {report.title} PDF ({report.pdfSize}, opens in a new tab)
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
