const categories = ["workshop", "lecture", "competition", "outreach", "conclave", "ceremony", "other"] as const;
const modes = ["in-person", "online", "hybrid"] as const;
const chapter = "IEEE Industry Applications Society Student Branch Chapter, LBSCEK";

export type SiteEvent = Readonly<{
  slug: string;
  title: string;
  category: typeof categories[number];
  dateLabel: string;
  summary: string;
  sortKey: string;
  startDate?: string;
  endDate?: string;
  previousStartDate?: string;
  startTime?: string;
  endTime?: string;
  mode?: typeof modes[number];
  venue?: string;
  speakers?: readonly string[];
  organizers?: readonly string[];
  collaborators?: readonly string[];
  image?: string;
  imageAlt?: string;
  imageApproved?: true;
  reportUrl?: string;
  related?: readonly string[];
  externalUrl?: string;
}>;

export const siteEvents: readonly SiteEvent[] = [
  {
    slug: "startup-coffee-chat-2025",
    title: "Startup Coffee Chat — CS Manu Francis",
    category: "lecture",
    dateLabel: "July 2025",
    sortKey: "2025-07",
    summary: "An interactive session with CS Manu Francis about startup culture and innovation.",
    image: "/events/EV_03.jpg", imageAlt: "Startup Coffee Chat event poster", imageApproved: true,
  },
  {
    slug: "onam-tech-fusion-2025",
    title: "Onam Tech-Fusion",
    category: "workshop",
    dateLabel: "25 August 2025",
    sortKey: "2025-08-25",
    startDate: "2025-08-25",
    summary: "The Onam program combined technical workshops and competitions with a celebration of Kerala’s traditions.",
    image: "/events/EV_02.jpg", imageAlt: "Onam Tech-Fusion event poster", imageApproved: true,
    reportUrl: "/reports/2025/Onam_Tech_Fusion_2025_Report.pdf",
  },
  {
    slug: "useless-projects-hackathon-2025",
    title: "Useless Projects — TinkerHub Hackathon",
    category: "competition",
    dateLabel: "August 2025",
    sortKey: "2025-08",
    summary: "A hackathon focused on creating unconventional tech projects for fun and learning.",
    image: "/events/EV_04.jpg", imageAlt: "Useless Projects hackathon poster", imageApproved: true,
  },
  {
    slug: "inauguration-2025",
    title: "Inauguration Ceremony",
    category: "ceremony",
    dateLabel: "17 October 2025",
    sortKey: "2025-10-17",
    startDate: "2025-10-17",
    venue: "SDPK Lab, LBS College of Engineering, Kasaragod",
    organizers: [chapter],
    summary: "The IEEE IAS student chapter inaugurated its program at LBS College of Engineering, Kasaragod.",
    image: "/events/EV_01.jpg", imageAlt: "IEEE IAS chapter inauguration poster", imageApproved: true,
    reportUrl: "/reports/2025/inauguration-ceremony.pdf",
  },
  {
    slug: "automation-iot-basics-2026",
    title: "Automation 101 + IoT Basics",
    category: "lecture",
    dateLabel: "June 2026",
    sortKey: "2026-06",
    summary: "A talk on the fundamentals of automation and IoT and how they are applied in industry.",
    image: "/events/EV_05.jpg", imageAlt: "Automation 101 and IoT Basics poster", imageApproved: true,
  },
  {
    slug: "infographics-competition-2026",
    title: "Infographics Competition",
    category: "competition",
    dateLabel: "June 2026",
    sortKey: "2026-06",
    summary: "Participants presented ideas and information as visual infographics.",
    image: "/events/EV_06.jpeg", imageAlt: "Infographics Competition poster", imageApproved: true,
  },
  {
    slug: "brainvolt-2026",
    title: "BRAINVOLT — IEEE IAS Quiz Competition",
    category: "competition",
    dateLabel: "19 August 2026",
    sortKey: "2026-08-19",
    startDate: "2026-08-19",
    venue: "New Block, LBS College of Engineering, Kasaragod",
    organizers: [chapter],
    summary: "BRAINVOLT tested participants’ knowledge of current affairs and technology. The chapter published a recap and announced five prize placements.",
    image: "/events/EV_07.jpeg", imageAlt: "BRAINVOLT competition announcement poster", imageApproved: true,
  },
  {
    slug: "the-last-shift-2026",
    title: "The Last Shift — Bridging Students, Industry & Opportunities",
    category: "other",
    dateLabel: "27 September 2026",
    sortKey: "2026-09-27",
    startDate: "2026-09-27",
    venue: "ASAP Community Skill Park, Kasaragod",
    organizers: ["IEDC LBSCEK"],
    collaborators: [chapter],
    summary: "Announced as part of NOVICIA, this session focused on connecting students with industry and career opportunities.",
  },
  {
    slug: "aircraft-electrification-2026",
    title: "Aircraft Electrification and Its Challenges",
    category: "lecture",
    dateLabel: "28 September 2026",
    sortKey: "2026-09-28",
    startDate: "2026-09-28",
    startTime: "19:30",
    endTime: "21:30",
    mode: "online",
    organizers: [chapter],
    speakers: ["Sivakumar Nadarajan"],
    summary: "This Distinguished Lecture Program was announced to cover electrical systems, equipment health monitoring and electrification challenges in modern aircraft.",
  },
  {
    slug: "move-india-moothedath-2026",
    title: "IEEE MOVE India STEM Kit Outreach Program — Moothedath HSS",
    category: "outreach",
    dateLabel: "6 October 2026",
    sortKey: "2026-10-06",
    startDate: "2026-10-06",
    venue: "Moothedath Higher Secondary School, Taliparamba",
    organizers: ["Students of LBS College of Engineering"],
    collaborators: ["IEEE Student Branch LBSCEK", chapter],
    related: ["move-india-pullanhiod-2026"],
    summary: "The outreach program announcement included hands-on STEM activities focused on climate change and sustainability.",
  },
  {
    slug: "re-campus-2026",
    title: "RE:Campus ’26 — Campus Innovation Challenge",
    category: "competition",
    dateLabel: "11–16 October 2026",
    sortKey: "2026-10-11",
    startDate: "2026-10-11",
    endDate: "2026-10-16",
    organizers: [chapter],
    summary: "The IEEE Day innovation challenge invited campus ideas. Its announcement offered reimbursement of up to ₹5,000 toward hardware costs for an implemented winning idea.",
  },
  {
    slug: "zero2one-2026",
    title: "ZERO2ONE — Build Your First Project",
    category: "workshop",
    dateLabel: "14 October 2026",
    sortKey: "2026-10-14",
    startDate: "2026-10-14",
    startTime: "16:30",
    venue: "Makerspace, LBS College of Engineering, Kasaragod",
    organizers: [chapter],
    collaborators: ["TinkerHub LBSCEK", "Makerspace"],
    related: ["zero2one-part-2-2026"],
    summary: "Announced as part of IEEE Day, this workshop invited students to build their first project.",
  },
  {
    slug: "zero2one-part-2-2026",
    title: "ZERO2ONE — Build Your First Project, Part 2",
    category: "workshop",
    dateLabel: "28 October 2026",
    sortKey: "2026-10-28",
    startDate: "2026-10-28",
    startTime: "16:30",
    venue: "Makerspace, LBS College of Engineering, Kasaragod",
    organizers: [chapter],
    related: ["zero2one-2026"],
    summary: "The second session was announced as a follow-up for students who had registered for the first ZERO2ONE workshop.",
  },
  {
    slug: "soldering-workshop-2026",
    title: "Soldering Workshop — Learn. Solder. Create.",
    category: "workshop",
    dateLabel: "4 November 2026",
    sortKey: "2026-11-04",
    startDate: "2026-11-04",
    startTime: "16:30",
    endTime: "18:00",
    venue: "Electronics Workshop Lab, L Block, LBS College of Engineering, Kasaragod",
    organizers: [chapter],
    collaborators: ["Department of Electronics and Communication Engineering, LBSCEK", "TinkerHub LBSCEK", "Rocobots"],
    summary: "The workshop was announced to cover electronic component identification, soldering techniques and practical PCB soldering.",
  },
  {
    slug: "connected-autonomy-2026",
    title: "Connected Autonomy — How Vehicles Sense, Think & Communicate",
    category: "lecture",
    dateLabel: "14 November 2026",
    sortKey: "2026-11-14",
    startDate: "2026-11-14",
    startTime: "19:30",
    endTime: "21:00",
    mode: "online",
    organizers: [chapter],
    collaborators: ["IEEE ComSoc Student Branch Chapter, GECT"],
    speakers: ["Ujwal Uthaman"],
    summary: "This technical session explored autonomous vehicle perception, communication, decision-making and real-world safety challenges.",
  },
  {
    slug: "move-india-pullanhiod-2026",
    title: "IEEE MOVE India STEM Kit Outreach Program — Pullanhiod ALP School",
    category: "outreach",
    dateLabel: "18 November 2026",
    sortKey: "2026-11-18",
    startDate: "2026-11-18",
    venue: "Pullanhiod ALP School, Bavuparamba",
    organizers: ["Students of LBS College of Engineering"],
    collaborators: ["IEEE Student Branch LBSCEK", chapter],
    related: ["move-india-moothedath-2026"],
    summary: "The second school visit was announced as part of the IEEE MOVE India STEM Kit series on climate and sustainability.",
  },
  {
    slug: "align-2026",
    title: "ALIGN ’26 — Academia Linking Industry for Growth & Networks",
    category: "conclave",
    dateLabel: "18 December 2026",
    sortKey: "2026-12-18",
    startDate: "2026-12-18",
    previousStartDate: "2026-09-19",
    venue: "LBS College of Engineering, Kasaragod",
    mode: "in-person",
    organizers: [chapter],
    summary: "An industry–academia conclave. The event was rescheduled from 19 September 2026. See the official event site for the schedule and participation details.",
    externalUrl: "https://align-26.vercel.app/",
  },
];

function validDate(value: string) {
  const date = new Date(value);
  return /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    Number.isFinite(date.valueOf()) && date.toISOString().startsWith(value);
}

export function validateEvents(events: readonly SiteEvent[]) {
  const slugs = new Set(events.map((event) => event.slug));
  if (slugs.size !== events.length) throw new Error("Duplicate event slugs");

  for (const event of events) {
    const fail = (message: string) => { throw new Error(`${event.slug}: ${message}`); };
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(event.slug)) fail("Invalid slug");
    if (!event.title.trim() || !event.summary.trim() || !event.dateLabel.trim()) fail("Missing display text");
    if (!categories.includes(event.category) || (event.mode && !modes.includes(event.mode))) fail("Invalid category or mode");
    if (!validDate(event.sortKey.length === 7 ? `${event.sortKey}-01` : event.sortKey)) fail("Invalid sort key");

    const { startDate, endDate, previousStartDate, startTime, endTime } = event;
    for (const value of [startDate, endDate, previousStartDate]) {
      if (value !== undefined && !validDate(value)) fail("Invalid calendar date");
    }
    for (const value of [startTime, endTime]) {
      if (value !== undefined && !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value)) fail("Invalid local time");
    }
    if (!startDate && (endDate || previousStartDate || startTime || endTime)) fail("Start date required");
    if (startDate && endDate && endDate < startDate) fail("End date precedes start date");
    if (startTime && endTime && (!endDate || endDate === startDate) && endTime < startTime) fail("End time precedes start time");

    const { image, imageAlt, imageApproved, reportUrl, related, externalUrl } = event;
    if (image && (!imageApproved || !imageAlt?.trim() || !/^\/events\/[\w.-]+$/.test(image))) fail("Image requires an approved asset and alt text");
    if (!image && (imageAlt || imageApproved)) fail("Image metadata requires an asset");
    if (reportUrl && !/^\/reports\/\d{4}\/[\w.-]+\.pdf$/.test(reportUrl)) fail("Invalid report path");
    if (externalUrl && externalUrl !== "https://align-26.vercel.app/") fail("Unverified external event site");
    if (related?.some((slug) => slug === event.slug || !slugs.has(slug))) fail("Invalid related event");
  }
}

validateEvents(siteEvents);

export const detailEvents = siteEvents.filter((event) =>
  !event.externalUrl && event.startDate && (event.venue || event.mode === "online") && event.organizers?.length,
);

const localDateTime = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Asia/Kolkata", dateStyle: "short", timeStyle: "short",
});

export function getEventStatus(event: SiteEvent, now = new Date()) {
  const today = localDateTime.format(now).slice(0, 10);
  const lastDay = event.endDate ?? event.startDate;
  if (!lastDay) return event.sortKey.slice(0, 7) < today.slice(0, 7) ? "past" : "upcoming";
  return lastDay < today || (lastDay === today && event.endTime && localDateTime.format(now).slice(-5) >= event.endTime)
    ? "past" : "upcoming";
}

export function getEventHref(event: SiteEvent) {
  return event.externalUrl ??
    (detailEvents.includes(event) ? `/events/${event.slug}` : event.reportUrl);
}
