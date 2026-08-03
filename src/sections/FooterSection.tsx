import { Mail, Phone, Linkedin, FileDown, ArrowUpRight } from 'lucide-react';
import FadeIn from '../components/FadeIn';

const EMAIL = 'vallampatisampath@gmail.com';
const PHONE_DISPLAY = '+91 70933 66558';
const PHONE_HREF = '+917093366558';
const LINKEDIN = 'https://www.linkedin.com/in/sampath-kumar-vallampati-1a5b99325/';
const RESUME = `${import.meta.env.BASE_URL}Vallampati_Sampath_Kumar_Resume.pdf`;

const CARDS = [
  { Icon: Mail, label: 'Email', value: EMAIL, href: `mailto:${EMAIL}`, external: false, download: false },
  { Icon: Phone, label: 'Phone', value: PHONE_DISPLAY, href: `tel:${PHONE_HREF}`, external: false, download: false },
  { Icon: Linkedin, label: 'LinkedIn', value: 'sampath-kumar-vallampati', href: LINKEDIN, external: true, download: false },
  { Icon: FileDown, label: 'Résumé', value: 'Download PDF', href: RESUME, external: false, download: true },
];

export default function FooterSection() {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden rounded-t-[40px] border-t border-[#D7E2EA]/12 bg-[#0C0C0C] px-5 pb-10 pt-20 sm:rounded-t-[50px] sm:px-8 sm:pt-24 md:rounded-t-[60px] md:px-10 md:pt-28"
    >
      <div
        aria-hidden="true"
        className="drift-anim pointer-events-none absolute -top-1/4 left-1/2 h-[80vw] w-[80vw] max-w-[1000px] -translate-x-1/2 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(215, 226, 234, 0.08) 0%, rgba(12, 12, 12, 0) 70%)',
        }}
      />

      <div className="relative mx-auto max-w-6xl">
        <div className="flex flex-col items-center gap-8 text-center lg:flex-row lg:items-end lg:justify-between lg:text-left">
          <div className="flex flex-col items-center gap-5 lg:items-start">
            <FadeIn
              as="span"
              delay={0}
              y={20}
              className="inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/20 px-4 py-1.5 text-[0.65rem] font-light uppercase tracking-[0.22em] text-[#D7E2EA]/60 sm:text-xs"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#5DCAA5]" />
              Open to work
            </FadeIn>

            <FadeIn
              as="h2"
              delay={0.05}
              y={40}
              className="hero-heading font-black uppercase leading-none tracking-tight"
              style={{ fontSize: 'clamp(2.5rem, 10vw, 130px)' }}
            >
              Let&apos;s talk
            </FadeIn>

            <FadeIn
              as="p"
              delay={0.15}
              y={20}
              className="max-w-md font-light leading-relaxed text-[#D7E2EA]/55"
              style={{ fontSize: 'clamp(0.9rem, 1.6vw, 1.15rem)' }}
            >
              Looking for UI/UX roles and freelance work. Send a note about what
              you&apos;re building and I&apos;ll reply.
            </FadeIn>

            <FadeIn delay={0.25} y={20}>
              <a
                href={`mailto:${EMAIL}`}
                className="group inline-flex items-center gap-3 rounded-full px-8 py-3.5 text-xs font-medium uppercase tracking-widest text-white transition-transform duration-200 hover:scale-[1.03] sm:px-10 sm:py-4 sm:text-sm"
                style={{
                  background:
                    'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                  boxShadow:
                    '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
                  outline: '2px solid #FFFFFF',
                  outlineOffset: '-3px',
                }}
              >
                Start a conversation
                <ArrowUpRight
                  size={18}
                  strokeWidth={2}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </FadeIn>
          </div>

        </div>

        <FadeIn delay={0.2} y={30} className="mt-14 sm:mt-20">
          <ul className="grid list-none grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {CARDS.map(({ Icon, label, value, href, external, download }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  {...(download ? { download: true } : {})}
                  className="group flex h-full items-start gap-4 rounded-2xl border border-[#D7E2EA]/12 bg-[#D7E2EA]/[0.03] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#D7E2EA]/35 hover:bg-[#D7E2EA]/[0.06] sm:p-6"
                >
                  <Icon
                    size={20}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-[#D7E2EA]/50 transition-colors duration-300 group-hover:text-[#D7E2EA]"
                  />
                  <span className="flex min-w-0 flex-col gap-1">
                    <span className="text-[0.6rem] font-light uppercase tracking-[0.2em] text-[#D7E2EA]/40">
                      {label}
                    </span>
                    <span className="truncate text-sm font-light text-[#D7E2EA] sm:text-base">
                      {value}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </FadeIn>

        <div className="mt-14 flex flex-col gap-3 border-t border-[#D7E2EA]/10 pt-6 sm:mt-20 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.65rem] font-light uppercase tracking-[0.2em] text-[#D7E2EA]/35 sm:text-xs">
            Sampath Kumar · UI/UX Designer
          </p>
          <p className="text-[0.65rem] font-light uppercase tracking-[0.2em] text-[#D7E2EA]/35 sm:text-xs">
            Hyderabad, India
          </p>
        </div>
      </div>
    </footer>
  );
}
