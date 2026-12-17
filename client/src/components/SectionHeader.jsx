import Reveal from './Reveal';

export default function SectionHeader({
  id,
  eyebrow,
  title,
  description,
  light = false,
  className = '',
}) {
  return (
    <div className={className}>
      <Reveal>
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-gold" aria-hidden="true" />
          <p className={`eyebrow ${light ? 'text-gold-soft' : 'text-gold-dark'}`}>{eyebrow}</p>
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <h2
          id={id}
          className={`mt-5 max-w-3xl text-balance font-display text-4xl font-medium leading-[1.08] sm:text-5xl lg:text-[3.45rem] ${
            light ? 'text-ivory' : 'text-navy'
          }`}
        >
          {title}
        </h2>
      </Reveal>

      {description ? (
        <Reveal delay={0.14}>
          <p
            className={`mt-5 max-w-2xl text-pretty text-[15px] leading-7 ${
              light ? 'text-ivory/65' : 'text-charcoal/65'
            }`}
          >
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
