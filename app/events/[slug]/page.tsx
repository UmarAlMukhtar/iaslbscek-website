import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { detailEvents, getEventHref, getEventStatus, siteEvents } from "../../data/events";
import { createPageMetadata } from "../../site";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const revalidate = 3600;

export function generateStaticParams() {
  return detailEvents.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = detailEvents.find((entry) => entry.slug === slug);
  if (!event) notFound();

  return createPageMetadata(`${event.title} | IEEE IAS LBSCEK`, event.summary, `/events/${event.slug}`);
}

function displayTime(value: string) {
  const [hour, minute] = value.split(":").map(Number);
  return `${hour % 12 || 12}:${String(minute).padStart(2, "0")} ${hour < 12 ? "AM" : "PM"}`;
}

export default async function EventDetail({ params }: PageProps) {
  const { slug } = await params;
  const event = detailEvents.find((entry) => entry.slug === slug);
  if (!event) notFound();

  const related = siteEvents.filter((candidate) => event.related?.includes(candidate.slug));
  return (
    <main id="main-content" className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-20">
      <Link className="inline-flex min-h-11 items-center underline underline-offset-4" href="/events">All events</Link>
      <article className="mt-4 space-y-6">
        <header className="space-y-4">
          <p className="font-semibold text-neutral-700">{getEventStatus(event) === "past" ? "Past event" : "Upcoming event"}</p>
          <h1 className="text-4xl font-black tracking-tight sm:text-6xl">{event.title}</h1>
        </header>
        <p className="text-lg leading-relaxed">{event.summary}</p>
        <dl className="grid gap-4 rounded-xl border border-neutral-300 bg-white p-5 sm:grid-cols-2">
          <div>
            <dt className="font-semibold">Date</dt>
            <dd><time dateTime={event.startDate}>{event.dateLabel}</time></dd>
          </div>
          {event.startTime && (
            <div>
              <dt className="font-semibold">Time</dt>
              <dd>{displayTime(event.startTime)}{event.endTime ? `–${displayTime(event.endTime)}` : ""} IST</dd>
            </div>
          )}
          <div>
            <dt className="font-semibold">Location</dt>
            <dd>{event.venue ?? "Online"}</dd>
          </div>
          {event.organizers && (
            <div>
              <dt className="font-semibold">Organizers</dt>
              <dd>{event.organizers.join(", ")}</dd>
            </div>
          )}
          {event.speakers && (
            <div>
              <dt className="font-semibold">Speakers</dt>
              <dd>{event.speakers.join(", ")}</dd>
            </div>
          )}
          {event.collaborators && (
            <div>
              <dt className="font-semibold">Collaborators and supporters</dt>
              <dd>{event.collaborators.join(", ")}</dd>
            </div>
          )}
        </dl>
        {event.reportUrl && <a className="underline underline-offset-4" href={event.reportUrl}>Read the event report (PDF)</a>}
        {related.length > 0 && (
          <section className="space-y-2" aria-labelledby="related-events">
            <h2 id="related-events" className="text-xl font-bold">Related events</h2>
            <ul className="list-disc space-y-2 pl-5">
              {related.map((item) => {
                const href = getEventHref(item);
                return <li key={item.slug}>{href ? <a className="underline underline-offset-4" href={href}>{item.title}</a> : item.title}</li>;
              })}
            </ul>
          </section>
        )}
      </article>
    </main>
  );
}
