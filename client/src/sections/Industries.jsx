import Reveal from '../components/Reveal';
import SectionHeader from '../components/SectionHeader';
import { industries } from '../data/industries';

export default function Industries() {
  return (
    <section
      id="industry"
      className="relative overflow-hidden bg-navy py-24 text-ivory sm:py-28 lg:py-36"
      aria-labelledby="industry-heading"
    >
      <div className="pointer-events-none absolute -right-40 top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full border border-ivory/[0.06]" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-56 -left-40 h-[440px] w-[440px] rounded-full border border-gold/10" aria-hidden="true" />

      <div className="container-editorial relative">
        <SectionHeader
          id="industry-heading"
          light
          eyebrow="04 — Industry Experience"
          title="Perspective Across Three Industries"
          description="Different sectors. One consistent approach: understand the need, build trust and follow through."
        />

        <div className="mt-14 grid border-t border-ivory/15 lg:mt-20 lg:grid-cols-3">
          {industries.map((industry, index) => (
            <Reveal
              key={industry.name}
              delay={index * 0.08}
              className={`group relative border-ivory/10 py-9 ${
                index < industries.length - 1 ? 'border-b lg:border-b-0' : ''
              } ${
                index === 0
                  ? 'lg:pr-8 xl:pr-10'
                  : index === 1
                    ? 'lg:border-l lg:px-8 xl:px-10'
                    : 'lg:border-l lg:pl-8 xl:pl-10'
              }`}
            >
              <span
                className="absolute left-0 top-[-1px] h-px w-0 bg-gold transition-all duration-700 ease-editorial group-hover:w-full"
                aria-hidden="true"
              />

              <span
                className="font-display text-2xl font-medium text-gold/90"
                aria-hidden="true"
              >
                {industry.number}
              </span>

              <h3 className="mt-7 font-display text-[2.4rem] font-medium leading-none text-ivory sm:text-[2.6rem] lg:text-[2.35rem] xl:text-[2.65rem]">
                {industry.name}
              </h3>
              <p className="mt-4 font-display text-xl italic leading-snug text-gold-soft">
                {industry.headline}
              </p>
              <p className="mt-5 text-pretty text-[14.5px] leading-7 text-ivory/65">
                {industry.description}
              </p>

              <ul className="mt-7 flex flex-wrap gap-x-4 gap-y-2.5 border-t border-ivory/10 pt-5">
                {industry.focus.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.12em] text-ivory/50"
                  >
                    <span className="h-1 w-1 rounded-full bg-gold/80" aria-hidden="true" />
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
