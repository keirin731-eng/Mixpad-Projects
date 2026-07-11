import Image from "next/image";
import { siteContent } from "@/content/site";

export default function Hero() {
  const { hero } = siteContent;
  return (
    <section
      id="top"
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden"
    >
      {/* Hero image. object-position tuned so the four shelties remain in
          frame on both desktop (wide) and mobile (tall) viewports. */}
      <Image
        src={hero.imageSrc}
        alt={hero.imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-[center_40%] sm:object-[center_35%]"
      />

      {/* Subtle overlay to lift text off the photo without muddying the
          soft-blue / white palette. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/50"
      />

      <div className="relative z-10 mx-auto flex h-full max-w-5xl flex-col items-center justify-end px-6 pb-20 text-center text-white sm:justify-center sm:pb-0">
        <p className="font-serif-en text-xl italic tracking-[0.15em] text-white/95 sm:text-2xl md:text-3xl">
          {hero.subtitle}
        </p>
        <h1 className="mt-4 font-serif-en text-3xl font-light uppercase leading-tight tracking-[0.35em] sm:text-5xl md:text-6xl">
          {hero.title}
        </h1>
        <p className="mt-6 max-w-xl text-sm leading-8 text-white/90 sm:text-base">
          {hero.description}
        </p>
      </div>

      <a
        href="#about"
        aria-label="下へスクロール"
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-white/90"
      >
        <span className="block h-10 w-px bg-white/70" />
      </a>
    </section>
  );
}
