import Link from "next/link";
import { EventCards } from "../components/Events";
import { siteEvents } from "../data/events";
import { createPageMetadata } from "../site";

export const revalidate = 3600;

const title = "Events | IEEE IAS LBSCEK";
const description = "Browse the IEEE Industry Applications Society Student Branch Chapter’s workshops, talks, competitions and outreach at LBS College of Engineering, Kasaragod.";

export const metadata = createPageMetadata(title, description, "/events");

export default function EventsIndex() {
  const now = new Date();
  const sorted = [...siteEvents].sort((a, b) => b.sortKey.localeCompare(a.sortKey));
  const years = [...new Set(sorted.map((event) => event.sortKey.slice(0, 4)))];

  return (
    <main id="main-content" className="mx-auto max-w-6xl space-y-10 px-5 py-12 sm:px-8 sm:py-20">
      <header className="space-y-4">
        <Link className="inline-flex min-h-11 items-center underline underline-offset-4" href="/#events">Chapter homepage</Link>
        <h1 className="text-4xl font-black tracking-tight sm:text-6xl">Events</h1>
      </header>
      {years.map((year) => (
        <section key={year} aria-labelledby={`events-${year}`} className="space-y-4">
          <h2 id={`events-${year}`} className="text-3xl font-bold tracking-tight">{year}</h2>
          <EventCards events={sorted.filter((event) => event.sortKey.startsWith(year))} now={now} />
        </section>
      ))}
    </main>
  );
}
