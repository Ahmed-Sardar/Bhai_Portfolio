import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { profile } from '../data/profile';

export default function NotFoundPage() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Page Not Found | Saud Sardar';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  const currentYear = new Date().getFullYear();

  return (
    <div className="flex min-h-screen flex-col bg-ivory">
      <header className="border-b border-navy/10">
        <div className="container-editorial flex h-[76px] items-center justify-between lg:h-[88px]">
          <Link
            to="/"
            className="inline-flex items-center gap-3"
            aria-label="Saud Sardar — home"
          >
            <span className="h-2 w-2 bg-gold" aria-hidden="true" />
            <span className="text-[14px] font-semibold uppercase tracking-[0.24em] text-navy sm:text-[15px]">
              Saud Sardar
            </span>
          </Link>
          <span className="eyebrow text-gold-dark">Page Not Found</span>
        </div>
      </header>

      <main id="main-content" className="flex flex-1 items-center">
        <div className="container-editorial grid w-full gap-6 py-20 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-5">
            <p
              className="font-display text-[8rem] font-medium leading-none text-navy/10 sm:text-[10rem] lg:text-[12rem]"
              aria-hidden="true"
            >
              404
            </p>
          </div>

          <div className="lg:col-span-7 lg:pl-8">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              <p className="eyebrow text-gold-dark">Error 404</p>
            </div>
            <h1 className="mt-5 text-balance font-display text-5xl font-medium leading-[1.05] text-navy sm:text-6xl">
              This page has moved on.
            </h1>
            <p className="mt-6 max-w-lg text-pretty text-[15px] leading-7 text-charcoal/65 sm:text-base">
              The page you are looking for does not exist or may have been moved. Return to the
              portfolio to explore Saud&apos;s experience and expertise.
            </p>
            <Link to="/" className="btn-primary group mt-8">
              <ArrowLeft
                size={16}
                strokeWidth={1.8}
                className="transition-transform duration-300 group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              Back to Portfolio
            </Link>
          </div>
        </div>
      </main>

      <footer className="border-t border-navy/10 py-6">
        <div className="container-editorial flex flex-col gap-2 text-xs text-charcoal/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} Saud Sardar. All rights reserved.</p>
          <p>{profile.title}</p>
        </div>
      </footer>
    </div>
  );
}
