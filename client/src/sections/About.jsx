import Reveal from '../components/Reveal';
import { about } from '../data/profile';

export default function About() {
  return (
    <section
      id="about"
      className="relative bg-white py-24 sm:py-28 lg:py-36"
      aria-labelledby="about-heading"
    >
      <div className="container-editorial grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-gold" aria-hidden="true" />
                <p className="eyebrow text-gold-dark">{about.eyebrow}</p>
              </div>
              <h2
                id="about-heading"
                className="mt-5 text-balance font-display text-4xl font-medium leading-[1.08] text-navy sm:text-5xl lg:text-[3.4rem]"
              >
                {about.heading}
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <dl className="mt-10 divide-y divide-navy/10 border-y border-navy/10">
                {about.glance.map((item) => (
                  <div
                    key={item.label}
                    className="grid grid-cols-[104px_minmax(0,1fr)] gap-4 py-3.5 sm:grid-cols-[124px_minmax(0,1fr)]"
                  >
                    <dt className="pt-0.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-charcoal/45">
                      {item.label}
                    </dt>
                    <dd className="text-[13.5px] leading-6 text-charcoal/80">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="space-y-6">
            {about.paragraphs.map((paragraph, index) => (
              <Reveal key={paragraph.slice(0, 28)} delay={0.06 + index * 0.05}>
                <p
                  className={`text-pretty text-[15.5px] leading-8 text-charcoal/75 sm:text-base ${
                    index === 0
                      ? 'first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-[4.6rem] first-letter:font-medium first-letter:leading-[0.78] first-letter:text-navy'
                      : ''
                  }`}
                >
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <blockquote className="mt-10 border-l-2 border-gold pl-6">
              <p className="text-balance font-display text-2xl font-medium italic leading-snug text-navy sm:text-[1.75rem]">
                {about.closing}
              </p>
            </blockquote>
          </Reveal>

          <Reveal delay={0.25}>
            <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-navy/10 pt-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-charcoal/55">
              <span>Healthcare</span>
              <span className="h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
              <span>EdTech</span>
              <span className="h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
              <span>Manufacturing</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
