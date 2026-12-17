import Reveal from '../components/Reveal';
import SectionHeader from '../components/SectionHeader';
import { expertise } from '../data/expertise';

export default function Expertise() {
  return (
    <section
      id="expertise"
      className="border-y border-navy/10 bg-white py-24 sm:py-28 lg:py-36"
      aria-labelledby="expertise-heading"
    >
      <div className="container-editorial">
        <SectionHeader
          id="expertise-heading"
          eyebrow="03 — Core Expertise"
          title="Capabilities Built for Growth"
          description="A focused set of commercial and operational strengths, developed across direct sales, channel networks and client-facing roles."
        />

        <div className="mt-14 grid border-t border-navy/10 lg:mt-20 lg:grid-cols-3">
          {expertise.map((group, index) => (
            <Reveal
              key={group.title}
              delay={index * 0.08}
              className={`border-navy/10 py-9 lg:border-b-0 lg:py-11 ${
                index === 0
                  ? 'border-b lg:pr-8 xl:pr-10'
                  : index === 1
                    ? 'border-b lg:border-l lg:border-b-0 lg:px-8 xl:px-10'
                    : 'lg:border-l lg:pl-8 xl:pl-10'
              }`}
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-[1.8rem] font-semibold leading-tight text-navy sm:text-[2rem]">
                  {group.title}
                </h3>
                <span
                  className="shrink-0 font-display text-2xl font-medium text-gold/80"
                  aria-hidden="true"
                >
                  {group.number}
                </span>
              </div>

              <ul className="mt-6">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="group flex items-center gap-3.5 border-b border-navy/[0.07] py-3.5 text-[14.5px] leading-6 text-charcoal/75 transition-colors duration-300 last:border-b-0 hover:text-navy"
                  >
                    <span
                      className="h-1 w-1 shrink-0 bg-gold transition-transform duration-300 group-hover:scale-150"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
