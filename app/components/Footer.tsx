import { Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-charcoal px-5 py-14 text-white sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 sm:grid-cols-2">
        <div className="space-y-3">
          <p className="text-xl font-bold">IEEE IAS LBSCEK</p>
          <p className="text-sm leading-relaxed text-white/85">LBS College of Engineering, Povval, Kasaragod, Kerala</p>
          <a href="https://ieeesblbscek.vercel.app/contact" className="inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4">
            Contact IEEE Student Branch
          </a>
        </div>
        <div className="space-y-3 sm:justify-self-end">
          <p className="text-sm font-semibold">Follow the chapter</p>
          <div className="flex flex-wrap gap-3">
            <a href="https://www.linkedin.com/showcase/ieee-ias-lbscek/" aria-label="LinkedIn" className="grid size-11 place-items-center rounded-full border border-white/60 hover:bg-accent hover:text-charcoal">
              <Linkedin size={20} aria-hidden="true" />
            </a>
            <a href="https://www.instagram.com/ieee.ias.lbscek/" aria-label="Instagram" className="grid size-11 place-items-center rounded-full border border-white/60 hover:bg-accent hover:text-charcoal">
              <Instagram size={20} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
