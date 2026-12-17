import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Mail, Menu, Phone, X } from 'lucide-react';
import { navigation, profile } from '../data/profile';
import useActiveSection from '../hooks/useActiveSection';

const sectionIds = navigation.map((item) => item.id);

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const activeSection = useActiveSection(sectionIds);
  const menuButtonRef = useRef(null);
  const panelRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      const firstLink = panelRef.current?.querySelector('a[href]');
      firstLink?.focus({ preventScroll: true });
    }, 80);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        window.requestAnimationFrame(() => menuButtonRef.current?.focus());
        return;
      }

      if (event.key !== 'Tab' || !panelRef.current) {
        return;
      }

      const focusable = [
        ...panelRef.current.querySelectorAll('a[href], button:not([disabled])'),
        menuButtonRef.current,
      ].filter(Boolean);

      if (focusable.length === 0) {
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-navy/10 bg-ivory/95 backdrop-blur-md">
        <div className="container-editorial flex h-[76px] items-center justify-between lg:h-[88px]">
          <a
            href="#home"
            className="group inline-flex shrink-0 items-center gap-3"
            aria-label="Saud Sardar — back to top"
          >
            <span
              className="h-2 w-2 bg-gold transition-transform duration-300 group-hover:scale-125"
              aria-hidden="true"
            />
            <span className="font-sans text-[14px] font-semibold uppercase tracking-[0.24em] text-navy sm:text-[15px]">
              Saud Sardar
            </span>
          </a>

          <nav className="hidden items-center gap-6 lg:flex xl:gap-8" aria-label="Primary">
            {navigation.map((item) => {
              const isActive = activeSection === item.id;

              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative py-2 text-[13px] font-medium tracking-[0.01em] transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-px after:bg-gold after:transition-all after:duration-300 ${
                    isActive
                      ? 'text-navy after:w-full'
                      : 'text-charcoal/65 after:w-0 hover:text-navy hover:after:w-full'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="btn-primary hidden !px-5 !py-3 !text-[11px] sm:inline-flex"
            >
              Let&apos;s Connect
              <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center border border-navy/15 text-navy transition-colors duration-300 hover:border-gold lg:hidden"
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setIsOpen((open) => !open)}
            >
              {isOpen ? (
                <X size={20} strokeWidth={1.6} aria-hidden="true" />
              ) : (
                <Menu size={20} strokeWidth={1.6} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            ref={panelRef}
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.22, ease: 'easeOut' }}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-navy px-6 pb-8 pt-24 text-ivory lg:hidden"
          >
            <div className="container-editorial !px-0">
              <p className="eyebrow text-gold">Navigation</p>
              <nav aria-label="Mobile" className="mt-4 flex flex-col">
                {navigation.map((item, index) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setIsOpen(false)}
                    className="flex items-baseline justify-between border-b border-ivory/10 py-3.5 font-display text-[2rem] font-medium leading-tight text-ivory transition-colors duration-300 hover:text-gold-soft sm:text-4xl"
                  >
                    <span>{item.label}</span>
                    <span className="font-sans text-[10px] font-medium tracking-[0.2em] text-gold/70">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </a>
                ))}
              </nav>

              <div className="mt-8 space-y-3 border-t border-ivory/10 pt-6 text-sm text-ivory/65">
                <a
                  href={profile.phoneHref}
                  className="flex items-center gap-3 transition-colors hover:text-gold"
                >
                  <Phone size={15} strokeWidth={1.6} aria-hidden="true" />
                  {profile.phone}
                </a>
                <a
                  href={profile.emailHref}
                  className="flex items-center gap-3 break-all transition-colors hover:text-gold"
                >
                  <Mail size={15} strokeWidth={1.6} aria-hidden="true" />
                  {profile.email}
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
