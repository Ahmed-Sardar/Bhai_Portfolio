import { Download, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import ContactForm from '../components/ContactForm';
import Reveal from '../components/Reveal';
import SectionHeader from '../components/SectionHeader';
import { contact, profile } from '../data/profile';

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-navy py-24 text-ivory sm:py-28 lg:py-36"
      aria-labelledby="contact-heading"
    >
      <div
        className="pointer-events-none absolute -right-48 -top-40 h-[460px] w-[460px] rounded-full border border-ivory/[0.06]"
        aria-hidden="true"
      />

      <div className="container-editorial relative">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16 xl:gap-20">
          <div className="lg:col-span-5">
            <SectionHeader
              id="contact-heading"
              light
              eyebrow={contact.eyebrow}
              title={contact.heading}
              description={contact.supporting}
            />

            <Reveal delay={0.15} className="mt-10">
              <dl className="divide-y divide-ivory/10 border-y border-ivory/10">
                <div className="grid grid-cols-[22px_minmax(0,1fr)] gap-4 py-4">
                  <Phone size={17} strokeWidth={1.6} className="mt-1 text-gold" aria-hidden="true" />
                  <div>
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ivory/45">
                      {contact.labels.phone}
                    </dt>
                    <dd className="mt-1 text-[15px] text-ivory/85">
                      <a
                        href={profile.phoneHref}
                        className="transition-colors duration-300 hover:text-gold"
                      >
                        {profile.phone}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="grid grid-cols-[22px_minmax(0,1fr)] gap-4 py-4">
                  <Mail size={17} strokeWidth={1.6} className="mt-1 text-gold" aria-hidden="true" />
                  <div>
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ivory/45">
                      {contact.labels.email}
                    </dt>
                    <dd className="mt-1 text-[15px] text-ivory/85">
                      <a
                        href={profile.emailHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="break-all transition-colors duration-300 hover:text-gold"
                      >
                        {profile.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="grid grid-cols-[22px_minmax(0,1fr)] gap-4 py-4">
                  <MapPin size={17} strokeWidth={1.6} className="mt-1 text-gold" aria-hidden="true" />
                  <div>
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ivory/45">
                      {contact.labels.location}
                    </dt>
                    <dd className="mt-1 text-[15px] text-ivory/85">{profile.location}</dd>
                  </div>
                </div>

                <div className="grid grid-cols-[22px_minmax(0,1fr)] gap-4 py-4">
                  <Linkedin size={17} strokeWidth={1.6} className="mt-1 text-gold" aria-hidden="true" />
                  <div>
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ivory/45">
                      LinkedIn
                    </dt>
                    <dd className="mt-1 text-[15px] text-ivory/85">
                      <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="transition-colors duration-300 hover:text-gold">
                        View my LinkedIn profile
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </Reveal>

            <Reveal delay={0.22}>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={profile.phoneHref} className="btn-light">
                  <Phone size={15} strokeWidth={1.7} aria-hidden="true" />
                  {contact.actions.call}
                </a>
                <a
                  href={profile.emailComposeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-light"
                  aria-label={`${contact.actions.email} at ${profile.email} (opens Gmail in a new tab)`}
                >
                  <Mail size={15} strokeWidth={1.7} aria-hidden="true" />
                  {contact.actions.email}
                </a>
                <a
                  href={profile.resumeHref}
                  download={profile.resumeFileName}
                  className="btn-gold"
                >
                  <Download size={15} strokeWidth={1.7} aria-hidden="true" />
                  {contact.actions.resume}
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
