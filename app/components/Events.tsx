import Image from "next/image";
import Link from "next/link";
import { getEventHref, getEventStatus, siteEvents, type SiteEvent } from "../data/events";

const categoryLabels: Record<SiteEvent["category"], string> = {
  workshop: "Workshop",
  lecture: "Talk",
  competition: "Competition",
  outreach: "Outreach",
  conclave: "Conclave",
  ceremony: "Ceremony",
  other: "Chapter event",
};

export function EventCards({
  events,
  now,
  heading: Heading = "h3",
}: {
  events: readonly SiteEvent[];
  now: Date;
  heading?: "h3" | "h4";
}) {
  return (
    <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {events.map((event) => {
        const href = getEventHref(event);
        return (
          <li key={event.slug} className="rounded-xl border border-neutral-300 bg-white text-neutral-950">
            <article className="h-full">
              {event.image && event.imageAlt && (
                <div className="relative aspect-[2/1] overflow-hidden rounded-t-xl bg-neutral-100">
                  <Image
                    src={event.image}
                    alt={event.imageAlt}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
                    className="object-cover object-top"
                  />
                </div>
              )}
              <div className="space-y-3 p-5">
                <p className="flex flex-wrap gap-x-2 gap-y-1 text-sm font-medium text-neutral-700">
                  <span>{categoryLabels[event.category]}</span>
                  <span aria-hidden="true">·</span>
                  {event.startDate ? <time dateTime={event.startDate}>{event.dateLabel}</time> : <span>{event.dateLabel}</span>}
                  {getEventStatus(event, now) === "upcoming" && <span className="font-semibold text-green-900">Upcoming</span>}
                </p>
                <Heading className="text-xl leading-snug font-bold tracking-tight">
                  {href?.startsWith("/events/") ? (
                    <Link className="underline decoration-2 underline-offset-4" href={href} prefetch={false}>
                      {event.title}
                    </Link>
                  ) : href ? (
                    <a className="underline decoration-2 underline-offset-4" href={href}>
                      {event.title}{href.endsWith(".pdf") ? " (PDF)" : ""}
                    </a>
                  ) : event.title}
                </Heading>
                <p className="text-sm leading-relaxed text-neutral-700">{event.summary}</p>
              </div>
            </article>
          </li>
        );
      })}
    </ul>
  );
}

export default function Events() {
  const now = new Date();
  const byDate = (a: SiteEvent, b: SiteEvent) => a.sortKey.localeCompare(b.sortKey);
  const upcoming = siteEvents.filter((event) => getEventStatus(event, now) === "upcoming").sort(byDate).slice(0, 3);
  const past = siteEvents.filter((event) => getEventStatus(event, now) === "past").sort((a, b) => byDate(b, a)).slice(0, 3);

  return (
    <section id="events" aria-labelledby="events-heading" className="scroll-mt-24 bg-neutral-50 px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="events-heading" className="text-4xl font-black tracking-tight sm:text-5xl">Events</h2>
          <Link className="min-h-11 inline-flex items-center rounded-full border border-neutral-500 px-5 font-semibold hover:bg-neutral-100" href="/events" prefetch={false}>
            View all events
          </Link>
        </div>
        {upcoming.length > 0 ? (
          <section className="space-y-4" aria-labelledby="upcoming-events-heading">
            <h3 id="upcoming-events-heading" className="text-2xl font-bold tracking-tight">Upcoming events</h3>
            <EventCards events={upcoming} now={now} heading="h4" />
          </section>
        ) : <p className="text-neutral-700">No upcoming events are announced.</p>}
        {past.length > 0 && (
          <section className="space-y-4" aria-labelledby="past-events-heading">
            <h3 id="past-events-heading" className="text-2xl font-bold tracking-tight">Past events</h3>
            <EventCards events={past} now={now} heading="h4" />
          </section>
        )}
      </div>
    </section>
  );
}
