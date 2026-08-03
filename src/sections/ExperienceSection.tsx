import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Search, PenTool, ShoppingBag, TrendingUp, MessageSquare } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import Float from '../components/Float';
import { DashedArc, MockBrowser, MockList, MockPhone } from '../components/Ornaments';

const ROLE = {
  title: 'UI/UX Designer',
  place: 'Spinabot',
  summary: [
    'Designed end-to-end experiences for AI product websites,',
    'a mobile organic shop, and a travel booking app.',
  ],
};

const WORK = [
  {
    Icon: Search,
    heading: 'Research and flows',
    body: 'Ran user research, mapped the key journeys, and cut the friction out of the paths people actually take.',
  },
  {
    Icon: PenTool,
    heading: 'Wireframes to high fidelity',
    body: 'Took rough structure through to finished screens in Figma, with prototypes in between so decisions could be tested rather than argued about.',
  },
  {
    Icon: ShoppingBag,
    heading: 'Mobile commerce',
    body: 'Built the organic shop app UI — product discovery and a checkout that takes fewer taps and asks fewer questions.',
  },
  {
    Icon: TrendingUp,
    heading: 'Marketing site',
    body: 'Designed GrowthSpace end to end, keeping the layout responsive and the branding consistent from desktop down to phone.',
  },
  {
    Icon: MessageSquare,
    heading: 'Working with stakeholders',
    body: 'Turned requirements into screens and walked non-designers through the reasoning at each review, so feedback stayed on the problem.',
  },
];

export default function ExperienceSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'end 0.5'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="relative bg-[#0C0C0C] px-5 py-20 sm:px-8 sm:py-24 md:px-10 md:py-28">
      <div className="relative mx-auto max-w-7xl">
        <FadeIn delay={0} y={20} className="mb-4">
          <span className="inline-flex items-center gap-3">
            <span className="rounded-full border border-[#D7E2EA]/25 px-3.5 py-1.5 text-[0.72rem] font-medium tracking-[0.12em] text-[#D7E2EA]">
              01
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#D7E2EA]/80" />
            <span className="text-xs font-medium uppercase tracking-[0.16em] text-[#D7E2EA]/85 sm:text-sm">
              My journey so far
            </span>
          </span>
        </FadeIn>

        <FadeIn
          as="h2"
          delay={0.05}
          y={40}
          className="font-black uppercase leading-[0.82] tracking-tight text-white"
          style={{ fontSize: 'clamp(2.8rem, 10.5vw, 140px)' }}
        >
          Experience
        </FadeIn>

        <FadeIn delay={0.12} y={26} className="mt-5 flex flex-col gap-3">
          <h3
            className="font-bold uppercase leading-tight text-white"
            style={{ fontSize: 'clamp(1.05rem, 2.3vw, 1.75rem)' }}
          >
            {ROLE.title} — <span className="hero-heading">{ROLE.place}</span>
          </h3>
          <p
            className="flex flex-col font-light leading-relaxed text-[#D7E2EA]/60"
            style={{ fontSize: 'clamp(0.88rem, 1.45vw, 1.1rem)' }}
          >
            {ROLE.summary.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </p>
        </FadeIn>

        <div className="mt-12 flex flex-col gap-12 sm:mt-14 lg:flex-row lg:items-stretch lg:gap-10">
          <div ref={ref} className="relative w-full pl-14 sm:pl-[76px] lg:w-[52%]">
            <div className="absolute left-[23px] top-8 h-[calc(100%-4rem)] w-px bg-[#D7E2EA]/10 sm:left-[27px]" />
            <motion.div
              className="absolute left-[23px] top-8 h-[calc(100%-4rem)] w-px origin-top bg-[#D7E2EA]/40 sm:left-[27px]"
              style={{ scaleY: lineScale }}
            />

            <ul className="flex list-none flex-col gap-4 sm:gap-5">
              {WORK.map(({ Icon, heading, body }, i) => (
                <FadeIn
                  as="li"
                  key={heading}
                  delay={i * 0.08}
                  y={26}
                  className="group relative rounded-[18px] border border-[#D7E2EA]/12 bg-gradient-to-b from-[#D7E2EA]/[0.055] to-[#D7E2EA]/[0.015] p-5 transition-all duration-300 hover:border-[#D7E2EA]/30 sm:p-6"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-14 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-[#D7E2EA]/20 bg-[#111111] text-[#D7E2EA]/70 transition-all duration-300 group-hover:border-[#D7E2EA]/60 group-hover:text-[#D7E2EA] sm:-left-[76px] sm:h-14 sm:w-14"
                  >
                    <Icon size={20} strokeWidth={1.6} />
                  </span>

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-5 top-4 font-bold leading-none text-[#D7E2EA]/25 transition-colors duration-300 group-hover:text-[#D7E2EA]/40 sm:right-6"
                    style={{ fontSize: 'clamp(1.6rem, 3vw, 2.6rem)' }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  <h4
                    className="relative mb-2 pr-16 font-bold uppercase tracking-wide text-white"
                    style={{ fontSize: 'clamp(0.92rem, 1.7vw, 1.2rem)' }}
                  >
                    {heading}
                  </h4>
                  <p
                    className="relative max-w-xl font-light leading-relaxed text-[#D7E2EA]/55 transition-colors duration-300 group-hover:text-[#D7E2EA]/80"
                    style={{ fontSize: 'clamp(0.82rem, 1.4vw, 1rem)' }}
                  >
                    {body}
                  </p>
                </FadeIn>
              ))}
            </ul>
          </div>

          <div className="w-full lg:w-[48%]">
            <div className="relative mx-auto max-w-[720px] lg:sticky lg:top-[50vh] lg:-translate-y-1/2">
              <DashedArc className="absolute -top-[6%] left-[6%] hidden h-[62%] w-[92%] sm:block" />

              <FadeIn delay={0.2} y={30} x={40} duration={0.9}>
                <Float duration={7}>
                  <img
                    src={`${import.meta.env.BASE_URL}images/cartoon-desk.png`}
                    alt=""
                    aria-hidden="true"
                    className="w-full select-none"
                    draggable={false}
                  />
                </Float>
              </FadeIn>

              <div className="absolute left-0 top-[14%] hidden w-[38%] max-w-[170px] sm:block">
                <Float duration={6.5} delay={0.4}>
                  <MockBrowser />
                </Float>
              </div>
              <div className="absolute left-[2%] top-[46%] hidden w-[27%] max-w-[120px] sm:block">
                <Float duration={7.5} delay={1}>
                  <MockList />
                </Float>
              </div>
              <div className="absolute right-[1%] top-[32%] hidden w-[20%] max-w-[86px] sm:block">
                <Float duration={8} delay={0.7}>
                  <MockPhone />
                </Float>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
