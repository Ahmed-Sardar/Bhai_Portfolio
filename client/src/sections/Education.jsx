import Reveal from '../components/Reveal';
import SectionHeader from '../components/SectionHeader';
import { education } from '../data/education';

export default function Education() {
  return (
    <section
      id="education"
      className="bg-ivory py-24 sm:py-28 lg:py-36"
      aria-labelledby="education-heading"
    >
      <div className="container-editorial grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionHeader
              id="education-heading"
              eyebrow="05 — Education"
              title="Academic Foundation"
              description="Formal training in business management, engineering and technology."
            />
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="border-t border-navy/10">
            {education.map((item, index) => (
              <Reveal key={item.id} delay={index * 0.05}>
                <article className="grid grid-cols-[72px_minmax(0,1fr)] gap-4 border-b border-navy/10 py-7 sm:grid-cols-[112px_minmax(0,1fr)] sm:gap-6 lg:py-8">
                  <div>
                    <p className="font-display text-[2.1rem] font-medium leading-none text-gold-dark sm:text-[2.5rem]">
                      {item.year}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-display text-[1.65rem] font-semibold leading-tight text-navy sm:text-[1.9rem]">
                      {item.qualification}
                    </h3>
                    {item.institution ? (
                      <p className="mt-2 text-[14.5px] leading-6 text-charcoal/70">
                        {item.institution}
                      </p>
                    ) : null}
                    {item.detail ? (
                      <p className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.15em] text-charcoal/45">
                        {item.detail}
                      </p>
                    ) : null}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
