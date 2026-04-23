import { siteContent } from "@/content/site";

export default function About() {
  const { about } = siteContent;
  return (
    <section
      id="about"
      className="relative bg-white py-24 sm:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[color:var(--color-sky-soft)] to-transparent"
      />

      <div className="relative mx-auto max-w-3xl px-6">
        <div className="text-center">
          <p className="font-serif-en text-sm uppercase tracking-[0.4em] text-[color:var(--color-accent)]">
            {about.tagline}
          </p>
          <h2 className="mt-4 font-serif-en text-4xl font-light tracking-[0.2em] text-slate-800 sm:text-5xl">
            {about.heading}
          </h2>
          <div className="mx-auto mt-6 h-px w-16 bg-[color:var(--color-sky-mid)]" />
        </div>

        <div className="mt-12 space-y-6 text-balance-ja text-[15px] leading-9 text-slate-700 sm:text-base">
          {about.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <p className="mt-10 text-center font-serif-en text-lg italic text-[color:var(--color-ink-soft)]">
          — {about.kennelName} —
        </p>
      </div>
    </section>
  );
}
