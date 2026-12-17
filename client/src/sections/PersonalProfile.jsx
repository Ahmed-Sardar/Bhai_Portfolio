import { Languages, MapPin } from 'lucide-react';
import Reveal from '../components/Reveal';
import { personal } from '../data/profile';

export default function PersonalProfile() {
  return (
    <section
      id="profile"
      className="bg-white py-20 sm:py-24 lg:py-28"
      aria-labelledby="personal-heading"
    >
      <div className="container-editorial">
        <div className="grid gap-10 border-y border-navy/10 py-10 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-14">
          <div className="lg:col-span-4">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-gold" aria-hidden="true" />
                <p className="eyebrow text-gold-dark">{personal.eyebrow}</p>
              </div>
              <h2
                id="personal-heading"
                className="mt-4 font-display text-4xl font-medium leading-tight text-navy sm:text-[2.75rem]"
              >
                {personal.heading}
              </h2>
              <p className="mt-4 text-[15px] leading-7 text-charcoal/65">{personal.note}</p>
            </Reveal>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-8">
            <Reveal delay={0.08}>
              <div className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-gold/35 text-gold-dark">
                  <MapPin size={18} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-charcoal/45">
                    {personal.locationLabel}
                  </p>
                  <p className="mt-1.5 font-display text-2xl font-medium leading-tight text-navy">
                    {personal.location}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-gold/35 text-gold-dark">
                  <Languages size={18} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-charcoal/45">
                    {personal.languagesLabel}
                  </p>
                  <p className="mt-1.5 font-display text-2xl font-medium leading-tight text-navy">
                    {personal.languages.join(' & ')}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
