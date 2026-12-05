import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main-content" className="mx-auto max-w-3xl space-y-5 px-5 py-16 sm:px-8 sm:py-24">
      <h1 className="text-4xl font-black tracking-tight sm:text-6xl">Page not found</h1>
      <p>Check the address or find an event in the chapter archive.</p>
      <p className="flex flex-wrap gap-5">
        <Link className="inline-flex min-h-11 items-center underline underline-offset-4" href="/">Chapter homepage</Link>
        <Link className="inline-flex min-h-11 items-center underline underline-offset-4" href="/events">All events</Link>
      </p>
    </main>
  );
}
