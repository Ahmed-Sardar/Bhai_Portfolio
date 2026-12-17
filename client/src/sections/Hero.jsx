import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import Reveal from '../components/Reveal';
import { hero, profile } from '../data/profile';
import portraitLarge from '../assets/saud-sardar-1000.webp';
import portraitSmall from '../assets/saud-sardar-640.webp';

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="home" className="relative overflow-hidden bg-ivory">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-y-0 right-0 hidden w-[46%] bg-white lg:block" />
        <div className="absolute inset-y-0 right-[46%] hidden w-px bg-navy/[0.06] lg:block" />
        <div className="absolute -right-24 top-24 h-64 w-64 rounded-full border border-gold/20 lg:hidden" />
      </div>

      <div className="container-editorial relative grid items-center gap-14 pb-16 pt-10 sm:pt-14 lg:min-h-[calc(100vh-88px)] lg:grid-cols-[1.06fr_0.94fr] lg:gap-12 lg:pb-20 lg:pt-12 xl:gap-20">
        <div className="max-w-[680px]">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              <p className="eyebrow text-[10px] leading-5 text-gold-dark sm:text-[11px]">
                {hero.eyebrow}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-6 text-balance font-display text-[2.85rem] font-medium leading-[1.02] tracking-[-0.01em] text-navy sm:text-6xl lg:text-[4.1rem] xl:text-[4.85rem]">
              {hero.headingLead}
              <span className="mt-1 block font-medium italic">{hero.headingAccent}</span>
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-7 max-w-xl text-pretty text-[15px] leading-7 text-charcoal/70 sm:text-base sm:leading-8">
              {hero.supporting}
            </p>
          </Reveal>

          <Reveal delay={0.22}>
            <div className="mt-7 flex items-center gap-4 border-l-2 border-gold pl-4">
              <div>
                <p className="font-display text-2xl font-semibold leading-none text-navy sm:text-[1.7rem]">
                  {profile.name}
                </p>
                <p className="mt-1.5 text-[12px] font-medium uppercase tracking-[0.14em] text-charcoal/55 sm:text-[13px]">
                  {profile.title}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.28}>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#experience" className="btn-primary group">
                {hero.primaryCta}
                <ArrowDown
                  size={16}
                  strokeWidth={1.8}
                  className="transition-transform duration-300 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <a href="#contact" className="btn-outline group">
                {hero.secondaryCta}
                <ArrowUpRight
                  size={16}
                  strokeWidth={1.8}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.34}>
            <dl className="mt-10 grid max-w-lg grid-cols-3 border-t border-navy/10 pt-6 sm:mt-12">
              {hero.facts.map((fact, index) => (
                <div
                  key={fact.label}
                  className={`flex flex-col ${
                    index > 0 ? 'border-l border-navy/10 pl-4 sm:pl-6' : 'pr-4'
                  }`}
                >
                  <dt className="order-2 mt-1.5 text-[9px] font-medium uppercase leading-4 tracking-[0.14em] text-charcoal/50 sm:text-[10px] sm:tracking-[0.16em]">
                    {fact.label}
                  </dt>
                  <dd
                    className={`order-1 font-display font-semibold leading-none text-navy ${
                      fact.compact
                        ? 'pt-1.5 text-[1.35rem] sm:text-[1.65rem]'
                        : 'text-[2.1rem] sm:text-[2.5rem]'
                    }`}
                  >
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <motion.div
          className="relative mx-auto w-full max-w-[430px] sm:max-w-[480px] lg:mr-0 lg:max-w-[500px]"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.9,
            delay: shouldReduceMotion ? 0 : 0.15,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <div className="relative">
            <div
              className="absolute -right-3 top-6 h-[calc(100%-1.5rem)] w-full border border-gold/45 sm:-right-5"
              aria-hidden="true"
            />
            <div
              className="absolute -left-3 -top-3 h-20 w-20 border-l border-t border-navy/20 sm:-left-5 sm:-top-5 sm:h-24 sm:w-24"
              aria-hidden="true"
            />

            <div className="relative aspect-[4/5] overflow-hidden bg-mist shadow-[0_28px_60px_-32px_rgba(20,38,61,0.35)]">
              <img
                src={portraitLarge}
                srcSet={`${portraitSmall} 640w, ${portraitLarge} 1000w`}
                sizes="(min-width: 1024px) 500px, (min-width: 640px) 480px, 90vw"
                width="1000"
                height="1250"
                alt={hero.imageAlt}
                fetchpriority="high"
                decoding="async"
                className="h-full w-full object-cover object-center"
              />
              <div
                className="absolute inset-0 ring-1 ring-inset ring-navy/10"
                aria-hidden="true"
              />
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-navy/10 pt-4">
              <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-charcoal/50">
                Hyderabad, India
              </span>
              <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-gold-dark">
                Portfolio
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
