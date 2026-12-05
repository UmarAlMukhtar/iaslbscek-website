import Image from "next/image";

export default function Hero() {
  return (
    <section id="hero" className="relative isolate flex sm:min-h-[min(680px,calc(100svh_-_4.5rem))] scroll-mt-24 items-center overflow-hidden bg-charcoal text-white">
      <Image
        src="/hero-poster.webp"
        alt=""
        fill
        sizes="100vw"
        fetchPriority="high"
        loading="eager"
        className="-z-20 object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-charcoal via-charcoal/95 to-charcoal/55 sm:via-charcoal/85" aria-hidden="true" />
      <div className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
        <p className="mb-4 text-sm font-semibold tracking-widest text-accent uppercase">LBS College of Engineering, Kasaragod</p>
        <h1 className="max-w-3xl text-4xl leading-[1.07] font-bold tracking-tight text-balance sm:text-6xl lg:text-7xl">
          IEEE Industry Applications Society Student Branch Chapter
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
          Explore engineering beyond the classroom through technical talks, workshops and industry collaboration.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="https://align-26.vercel.app/" className="inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-sm font-bold text-charcoal hover:bg-white">
            Explore ALIGN ’26
          </a>
          <a href="https://ieeesblbscek.vercel.app/contact" className="inline-flex min-h-11 items-center rounded-full border border-white/65 bg-charcoal/60 px-5 text-sm font-bold hover:bg-charcoal">
            Contact IEEE Student Branch
          </a>
        </div>
      </div>
    </section>
  );
}
