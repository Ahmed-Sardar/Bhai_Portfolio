import { ArrowUp, MapPin } from 'lucide-react';
import { navigation, profile } from '../data/profile';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gold/20 bg-navy-deep text-ivory">
      <div className="container-editorial py-14 lg:py-16">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <a
              href="#home"
              className="inline-flex items-center gap-3"
              aria-label="Saud Sardar — back to top"
            >
              <span className="h-2 w-2 bg-gold" aria-hidden="true" />
              <span className="text-[15px] font-semibold uppercase tracking-[0.24em]">Saud Sardar</span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-7 text-ivory/60">{profile.title}</p>
            <p className="mt-4 flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-ivory/45">
              <MapPin size={14} strokeWidth={1.6} aria-hidden="true" />
              {profile.location}
            </p>
          </div>

          <nav className="md:col-span-4" aria-label="Footer">
            <p className="eyebrow text-gold/80">Quick Links</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-8 gap-y-3 text-sm">
              {navigation.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-ivory/70 transition-colors duration-300 hover:text-gold"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3 md:text-right">
            <p className="eyebrow text-gold/80">Connect</p>
            <div className="mt-5 flex flex-col gap-3 text-sm text-ivory/70 md:items-end">
              <a href={profile.phoneHref} className="transition-colors hover:text-gold">
                {profile.phone}
              </a>
              <a
                href={profile.emailHref}
                target="_blank"
                rel="noopener noreferrer"
                className="break-all transition-colors hover:text-gold"
              >
                {profile.email}
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-gold"
              >
                LinkedIn
              </a>
              <a
                href="#home"
                className="mt-2 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold/90 transition-colors hover:text-gold"
              >
                Back to top
                <ArrowUp size={14} strokeWidth={1.8} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-ivory/10 pt-6 text-xs text-ivory/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} Saud Sardar. All rights reserved.</p>
          <p>{profile.title}</p>
        </div>
      </div>
    </footer>
  );
}
