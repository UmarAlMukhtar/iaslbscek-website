import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-background px-5 py-16 sm:px-8 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">About the chapter</h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-charcoal/80">
            The IEEE Industry Applications Society (IAS) Student Branch Chapter at LBS College of Engineering, Kasaragod, connects what students learn in electrical engineering with real-world industrial systems.
          </p>
          <div className="mt-8 grid gap-5 border-t border-charcoal/15 pt-6 sm:grid-cols-2">
            <div>
              <h3 className="font-bold text-accent-ink">Build technical skills</h3>
              <p className="mt-1 text-sm leading-relaxed text-charcoal/80">Workshops, hands-on training and certification.</p>
            </div>
            <div>
              <h3 className="font-bold text-accent-ink">Connect with industry</h3>
              <p className="mt-1 text-sm leading-relaxed text-charcoal/80">Industrial visits, expert talks and technical collaboration.</p>
            </div>
          </div>
        </div>
        <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-charcoal/5">
          <Image
            src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80"
            alt=""
            fill
            sizes="(min-width: 1024px) 48vw, 100vw"
            className="object-cover grayscale"
          />
        </div>
      </div>
    </section>
  );
}
