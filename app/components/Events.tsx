"use client";

import Image from "next/image";
import { ArrowUpRight, ChevronsUpDown } from "lucide-react";
import { useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import eventData from "./event-log-data.json";
import styles from "./Events.module.css";

const tracks = [
  ["all", "All"],
  ["Lecture", "Talks"],
  ["Workshop", "Workshops"],
  ["Competition", "Competitions"],
  ["Outreach", "Outreach"],
  ["Conclave", "Conclaves"],
  ["Industry session", "Industry"],
  ["Ceremony", "Ceremonies"],
] as const;

type Track = (typeof tracks)[number][0];
type EventEntry = (typeof eventData)[number];

const pageSize = 10;
const indiaCalendar = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Kolkata", dateStyle: "short" });

function getIndiaDate() {
  return indiaCalendar.format(new Date());
}

function subscribeToDate(checkDate: () => void) {
  const timer = window.setInterval(checkDate, 60_000);
  return () => window.clearInterval(timer);
}

function EventCard({ event, upcoming }: { event: EventEntry; upcoming: boolean }) {
  const [expanded, setExpanded] = useState(false);
  const [isTruncated, setIsTruncated] = useState(false);
  const summaryRef = useRef<HTMLParagraphElement>(null);
  const headingId = `event-log-${event.slug}`;
  const briefId = `${headingId}-brief`;

  useLayoutEffect(() => {
    const summary = summaryRef.current;
    if (!summary) return;

    const measure = () => {
      const style = getComputedStyle(summary);
      const previewHeight = Number.parseFloat(style.lineHeight)
        * Number.parseInt(style.getPropertyValue("--brief-lines"), 10);
      const truncated = summary.scrollHeight > Math.ceil(previewHeight);
      setIsTruncated(truncated);
      if (!truncated) setExpanded(false);
    };

    const observer = new ResizeObserver(measure);
    observer.observe(summary);
    document.fonts.addEventListener("loadingdone", measure);

    return () => {
      observer.disconnect();
      document.fonts.removeEventListener("loadingdone", measure);
    };
  }, [event.summary]);

  return (
    <article className={styles.card} data-event={event.slug} data-expanded={expanded} aria-labelledby={headingId}>
      <div className={styles.cover}>
        {event.image && event.imageAlt ? (
          <Image
            src={event.image}
            alt={event.imageAlt}
            fill
            sizes="(max-width: 699px) 96px, (max-width: 1150px) 20vw, 230px"
          />
        ) : (
          <span className={styles.fallback} aria-hidden="true">{event.categoryLabel}</span>
        )}
        {upcoming && <span className={styles.badge}>Upcoming</span>}
      </div>

      <div className={styles.cardHeading}>
        <div className={styles.cardMeta}>
          <span>{event.categoryLabel}{" // "}{event.dateLabel}</span>
          {event.venue && <span className={styles.venue}>{event.venue}</span>}
        </div>
        <h3 id={headingId} tabIndex={-1}>{event.title}</h3>
      </div>

      <div className={styles.description}>
        <p className={styles.summary} id={briefId} ref={summaryRef}>{event.summary}</p>
        {event.venue && <p className={styles.briefVenue}>{event.venue}</p>}
      </div>

      {(isTruncated || event.href) && (
        <div className={styles.actions}>
          {isTruncated && (
            <button type="button" aria-expanded={expanded} aria-controls={briefId} onClick={() => setExpanded(!expanded)}>
              <ChevronsUpDown size={14} aria-hidden="true" />
              {expanded ? "Collapse brief" : "Read full brief"}
            </button>
          )}
          {event.href && (
            <a
              href={event.href}
              aria-label={event.href.endsWith(".pdf") ? `Read ${event.title} report (PDF)` : `Visit official site for ${event.title}`}
            >
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          )}
        </div>
      )}
    </article>
  );
}

export default function Events() {
  const [track, setTrack] = useState<Track>("all");
  const [limit, setLimit] = useState(pageSize);
  const today = useSyncExternalStore(subscribeToDate, getIndiaDate, () => null);
  const feedRef = useRef<HTMLDivElement>(null);
  const nextHeadingRef = useRef<string | null>(null);
  const matchingEvents = track === "all" ? eventData : eventData.filter((event) => event.categoryLabel === track);
  const visibleEvents = matchingEvents.slice(0, limit);
  const nextEvent = matchingEvents[limit];
  const eventLabel = matchingEvents.length === 1 ? "event" : "events";

  function selectTrack(nextTrack: Track) {
    if (nextTrack === track) return;
    setTrack(nextTrack);
    setLimit(pageSize);
    if (feedRef.current) feedRef.current.scrollTop = 0;
  }

  function showMore() {
    if (!nextEvent) return;
    nextHeadingRef.current = `event-log-${nextEvent.slug}`;
    setLimit(limit + pageSize);
  }

  useLayoutEffect(() => {
    const headingId = nextHeadingRef.current;
    nextHeadingRef.current = null;
    if (!headingId || !feedRef.current) return;
    const heading = document.getElementById(headingId);
    const card = heading?.closest("article");
    if (!heading || !card) return;

    const feed = feedRef.current;
    heading.focus({ preventScroll: true });
    feed.scrollTop += card.getBoundingClientRect().top - feed.getBoundingClientRect().top;
  }, [limit]);

  return (
    <section id="events" aria-labelledby="event-log-heading" className={styles.section}>
      <div className={styles.layout}>
        <aside className={styles.sidebar}>
          <header className={styles.header}>
            <div className={styles.kickerRow}>
              <p className={styles.kicker}>/ 03 Operations</p>
              <p className={styles.count} aria-live="polite">
                {nextEvent ? `${visibleEvents.length} of ${matchingEvents.length}` : visibleEvents.length} {eventLabel}
              </p>
            </div>
            <h2 id="event-log-heading">Event <em>Log</em></h2>
            <p className={styles.intro}>Explore IEEE IAS LBSCEK talks, workshops, competitions and outreach.</p>
          </header>

          <div className={styles.filters}>
            <p className={styles.label}>Filter by track</p>
            <div className={styles.chips} role="group" aria-label="Filter events by category">
              {tracks.map(([key, label]) => (
                <button key={key} type="button" aria-pressed={key === track} onClick={() => selectTrack(key)}>
                  {key === "all" ? `All (${eventData.length})` : label}
                </button>
              ))}
            </div>
          </div>
        </aside>

        <div ref={feedRef} className={styles.feed} role="region" aria-label="Event results" tabIndex={0}>
          {visibleEvents.map((event) => (
            <EventCard key={event.slug} event={event} upcoming={Boolean(today && event.endOn && event.endOn >= today)} />
          ))}
          {nextEvent && <button type="button" className={styles.more} onClick={showMore}>Show more events</button>}
        </div>
      </div>
    </section>
  );
}
