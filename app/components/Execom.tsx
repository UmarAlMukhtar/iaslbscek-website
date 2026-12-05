"use client";
import { useState } from "react";
import Image from "next/image";
import { Linkedin } from "lucide-react";

type Member = {
  name: string;
  role: string;
  dept: string;
  id: string;
  image: string;
  linkedin?: string;
};

const execomByYear: Record<string, Member[]> = {
  "2025": [
    { name: "Dr. Sarith Divakar M", role: "Faculty Advisor", dept: "Asst. Prof CSE", id: "STK-00", image: "/images/SDM.png", linkedin: "https://www.linkedin.com/in/sarithdivakarm/" },
    { name: "Srinivas Pai K", role: "Mentor", dept: "IEEE Senior Member", id: "STK-01", image: "/images/SPK.png", linkedin: "https://www.linkedin.com/in/ersreenivaspaik/" },
    { name: "K E Nandagopal", role: "Chairperson", dept: "S6 ECE", id: "STK-02", image: "/images/KE.png", linkedin: "https://www.linkedin.com/in/kenandagopal/" },
    { name: "Fathima Basheer MTP", role: "Vice Chairperson", dept: "S6 CSE", id: "STK-03", image: "/images/MTP.png", linkedin: "https://www.linkedin.com/in/fathimabasheermtp/" },
    { name: "Abdul Afuw", role: "Treasurer", dept: "S6 ME", id: "STK-04", image: "/images/AFU.png", linkedin: "https://www.linkedin.com/in/afuwabdulsathar/" },
    { name: "Thanseeha Nasrin PM", role: "Secretary", dept: "S4 CSE", id: "STK-05", image: "/images/TNPM.png", linkedin: "https://www.linkedin.com/in/thanseeha-na/" },
    { name: "Umar Al Mukhtar Ibrahimkutty", role: "Webmaster", dept: "S6 CSE", id: "STK-06", image: "/images/UAM.png", linkedin: "https://www.linkedin.com/in/umaralmukhtaribrahimkutty/" },
    { name: "Nithya A", role: "MDC", dept: "S4 CSE", id: "STK-07", image: "/images/NITY.png", linkedin: "https://www.linkedin.com/in/nithyaavilary/" },
    { name: "Aswathy Shyji", role: "MDC", dept: "S4 CSE", id: "STK-08", image: "/images/ASW.png", linkedin: "https://www.linkedin.com/in/aswathy-shyji/" },
    { name: "Aysha Safa", role: "MDC", dept: "S4 CSE", id: "STK-09", image: "/images/AYS.png", linkedin: "https://www.linkedin.com/in/aysha-safa-803b82330/" },
    { name: "Adhish R", role: "Designer", dept: "S6 CSE", id: "STK-10", image: "/images/ADH.png", linkedin: "https://www.linkedin.com/in/adhishratheesh/" },
    { name: "Nivedya PV", role: "Designer", dept: "S4 CSE", id: "STK-11", image: "/images/NIV.png", linkedin: "" },
    { name: "Neeraj Rajeev", role: "Technical Activity Coordinator", dept: "S4 CSE", id: "STK-12", image: "/images/NEER.png", linkedin: "https://www.linkedin.com/in/idkneeraj/" },
    { name: "Harikrishnan Panayal", role: "Student Activity Coordinator", dept: "S6 ECE", id: "STK-13", image: "/images/HARI.png", linkedin: "https://www.linkedin.com/in/harikrishnanpanayal/" },
  ],
  "2026": [
    { name: "Dr. Sarith Divakar M", role: "Faculty Advisor", dept: "Asst. Prof CSE", id: "STK-00", image: "/images/SDM.png", linkedin: "https://www.linkedin.com/in/sarithdivakarm/" },
    { name: "KE Nandagopal", role: "Mentor", dept: "IEEE IAS SBC Past Chair", id: "STK-01", image: "/images/KE.png", linkedin: "https://www.linkedin.com/in/kenandagopal/" },
    { name: "Fathima Basheer MTP", role: "Chairperson", dept: "S7 CSE", id: "STK-02", image: "/images/MTP.png", linkedin: "https://www.linkedin.com/in/fathimabasheermtp/" },
    { name: "Mohammed Zain", role: "Vice Chairperson", dept: "S7 EEE", id: "STK-03", image: "/images/zai.png", linkedin: "https://www.linkedin.com/in/zainm5158/" },
    { name: "Thameem T M", role: "Treasurer", dept: "S3 ECE", id: "STK-04", image: "/images/tha.png", linkedin: "https://www.linkedin.com/in/thameemtm/" },
    { name: "Thanseeha Nasrin PM", role: "Secretary", dept: "S5 CSE", id: "STK-05", image: "/images/TNPM.png", linkedin: "https://www.linkedin.com/in/thanseeha-na/" },
    { name: "Aswathy Shyji", role: "Webmaster", dept: "S5 CSE", id: "STK-06", image: "/images/ASW.png", linkedin: "https://www.linkedin.com/in/aswathy-shyji/" },
    { name: "Alphons N J", role: "MDC", dept: "S3 ECE", id: "STK-07", image: "/images/alp.png", linkedin: "https://www.linkedin.com/in/alphonsnj/" },
    { name: "Mohammed Shasin Chalil", role: "MDC", dept: "S3 CSE", id: "STK-08", image: "/images/sha.png", linkedin: "https://www.linkedin.com/in/mohammedshasinchalil/" },
    { name: "Nithya A", role: "Content Writer", dept: "S5 CSE", id: "STK-09", image: "/images/NITY.png", linkedin: "https://www.linkedin.com/in/nithyaavilary/" },
    { name: "Jyothish Nalinakshan", role: "Design Coordinator", dept: "S3 CSBS", id: "STK-10", image: "/images/jyo.png", linkedin: "https://www.linkedin.com/in/jyothish-nalinakshan/" },
    { name: "Mohammed Sinan", role: "EC Coordinator", dept: "S3 ECE", id: "STK-11", image: "/images/sin.png", linkedin: "https://www.linkedin.com/in/mohdsinanabdulla/" },
    { name: "Fathima Ridha P", role: "Technical Activity Coordinator", dept: "S3 CSE", id: "STK-12", image: "/images/riid.png", linkedin: "https://www.linkedin.com/in/fathimaridha/" },
    { name: "Ambika M", role: "Student Activity Coordinator", dept: "S3 ECE", id: "STK-13", image: "/images/ambi.png", linkedin: "https://www.linkedin.com/in/ambikaam/" },
  ],
};

export default function Execom() {
  const [activeYear, setActiveYear] = useState("2026");

  return (
    <section id="execom" className="scroll-mt-24 bg-background px-5 py-16 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">Executive Committee</h2>
        <div className="mt-6 flex flex-wrap items-center gap-2" role="group" aria-label="Committee year">
          {Object.keys(execomByYear).map((year) => (
            <button
              key={year}
              type="button"
              aria-pressed={activeYear === year}
              onClick={() => setActiveYear(year)}
              className="min-h-11 cursor-pointer rounded-full border border-charcoal/25 px-5 text-sm font-semibold aria-pressed:bg-charcoal aria-pressed:text-white"
            >
              {year}
            </button>
          ))}
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {execomByYear[activeYear].map((member) => (
            <li key={member.id} className="min-w-0 rounded-xl border border-charcoal/15 bg-white">
              <div className="relative aspect-4/5 overflow-hidden rounded-t-xl bg-charcoal/5">
                <Image
                  src={member.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-contain object-bottom"
                />
                {member.linkedin && (
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} on LinkedIn (opens in a new tab)`}
                    className="absolute right-2 bottom-2 grid size-11 place-items-center rounded-lg border border-charcoal/25 bg-white text-charcoal hover:bg-accent"
                  >
                    <Linkedin size={20} aria-hidden="true" />
                  </a>
                )}
              </div>
              <div className="space-y-1 p-3 sm:p-5">
                <h3 className="font-bold wrap-break-word">{member.name}</h3>
                <p className="text-sm leading-snug font-semibold text-accent-ink">{member.role}</p>
                <p className="text-sm text-charcoal/80">{member.dept}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
