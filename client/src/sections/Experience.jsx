import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionHeader from '../components/SectionHeader';
import { experience } from '../data/experience';

export default function Experience() {
  const defaultOpenId = experience.find((role) => role.current)?.id ?? experience[0].id;
  const [openId, setOpenId] = useState(defaultOpenId);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="experience"
      className="relative bg-ivory py-24 sm:py-28 lg:py-36"
      aria-labelledby="experience-heading"
    >
      <div className="container-editorial">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            id="experience-heading"
            eyebrow="02 — Professional Experience"
            title="A Decade of Building Business"
          />
          <Reveal delay={0.12} className="max-w-sm lg:pb-2 lg:text-right">
            <p className="text-pretty text-[15px] leading-7 text-charcoal/65">
              Six roles across healthcare, education and manufacturing — each one grounded in
              consultation, negotiation and long-term relationships.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 lg:mt-20">
          {experience.map((role, index) => {
            const isOpen = openId === role.id;
            const hasResponsibilities = role.responsibilities.length > 0;
            const panelId = `role-panel-${role.id}`;
            const isFirst = index === 0;
            const isLast = index === experience.length - 1;

            let lineClasses = 'top-0 bottom-0';

            if (isFirst && isLast) {
              lineClasses = 'hidden';
            } else if (isFirst) {
              lineClasses = 'bottom-0 top-[17px]';
            } else if (isLast) {
              lineClasses = 'top-0 h-[17px]';
            }

            return (
              <Reveal key={role.id} delay={Math.min(index * 0.04, 0.16)} amount={0.05}>
                <article className="group grid grid-cols-[28px_minmax(0,1fr)] md:grid-cols-[180px_44px_minmax(0,1fr)] lg:grid-cols-[220px_52px_minmax(0,1fr)]">
                  <div className="hidden pr-3 pt-2 text-right md:block lg:pr-5">
                    <p className="text-[12px] font-medium leading-5 text-navy">{role.duration}</p>
                    {role.location ? (
                      <p className="mt-1 text-[11px] leading-5 text-charcoal/45">{role.location}</p>
                    ) : null}
                  </div>

                  <div className="relative flex justify-center" aria-hidden="true">
                    <span
                      className={`absolute left-1/2 w-px -translate-x-1/2 bg-navy/10 ${lineClasses}`}
                    />
                    <span
                      className={`relative z-10 mt-2.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border transition-transform duration-300 group-hover:scale-110 ${
                        role.current ? 'border-gold bg-gold' : 'border-navy/25 bg-ivory'
                      }`}
                    >
                      {role.current ? <span className="h-1.5 w-1.5 rounded-full bg-navy" /> : null}
                    </span>
                  </div>

                  <div className={`min-w-0 ${isLast ? 'pb-0' : 'pb-12'} md:pb-14`}>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-dark">
                        {role.industry}
                      </span>
                      {role.current ? (
                        <span className="inline-flex items-center gap-1.5 border border-gold/40 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-gold-dark">
                          <span className="h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
                          Current
                        </span>
                      ) : null}
                    </div>

                    <h3 className="mt-2 font-display text-[1.8rem] font-semibold leading-tight text-navy transition-colors duration-300 group-hover:text-gold-dark sm:text-[2.1rem]">
                      {role.company}
                    </h3>
                    <p className="mt-1.5 text-[15px] font-medium leading-6 text-charcoal/80">
                      {role.position}
                    </p>
                    <p className="mt-2 text-[12px] leading-5 text-charcoal/50 md:hidden">
                      {role.duration}
                      {role.location ? ` · ${role.location}` : ''}
                    </p>

                    {role.summary && !hasResponsibilities ? (
                      <p className="mt-4 max-w-2xl text-[14.5px] leading-7 text-charcoal/65">
                        {role.summary}
                      </p>
                    ) : null}

                    {hasResponsibilities ? (
                      <>
                        <button
                          type="button"
                          onClick={() => setOpenId(isOpen ? null : role.id)}
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          className="group/toggle mt-5 inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-navy transition-colors duration-300 hover:text-gold-dark"
                        >
                          {isOpen ? 'Hide responsibilities' : 'View responsibilities'}
                          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-navy/15 transition-colors duration-300 group-hover/toggle:border-gold">
                            {isOpen ? (
                              <Minus size={13} strokeWidth={1.8} aria-hidden="true" />
                            ) : (
                              <Plus size={13} strokeWidth={1.8} aria-hidden="true" />
                            )}
                          </span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen ? (
                            <motion.div
                              key="content"
                              id={panelId}
                              role="region"
                              aria-label={`${role.company} responsibilities`}
                              initial={
                                shouldReduceMotion ? false : { height: 0, opacity: 0 }
                              }
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={
                                shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }
                              }
                              transition={{
                                duration: shouldReduceMotion ? 0 : 0.35,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className="overflow-hidden"
                            >
                              <div className="pt-5">
                                <ul className="space-y-3.5 border-l border-gold/35 pl-5">
                                  {role.responsibilities.map((responsibility) => (
                                    <li
                                      key={responsibility}
                                      className="relative text-pretty text-[14.5px] leading-7 text-charcoal/70 before:absolute before:-left-5 before:top-[0.7rem] before:h-1 before:w-1 before:rounded-full before:bg-gold"
                                    >
                                      {responsibility}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </motion.div>
                          ) : null}
                        </AnimatePresence>
                      </>
                    ) : null}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
