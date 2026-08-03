import { Rocket, PenTool, Users, Sparkles, Pencil } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import Float from '../components/Float';
import {
  OrbitBadge,
  DotGrid,
  IconChip,
  EllipseOrbit,
  ScrollCue,
} from '../components/Ornaments';

const PARAGRAPH = [
  'I design interfaces for mobile apps, AI products, and',
  'marketing sites. Most of my time goes into the part',
  'before the visuals: figuring out what someone is trying',
  'to do and where the current flow gets in their way.',
  'I like working with teams that care about the details.',
  'If you are building something, I would like to hear about it.',
];

const CARDS = [
  {
    Icon: Rocket,
    value: '03',
    label: 'Projects shipped',
    body: <>End-to-end design from concept to production.</>,
  },
  {
    Icon: PenTool,
    value: 'Figma',
    label: 'Primary tool',
    body: (
      <>
        Designing and prototyping{' '}
        <strong className="font-medium text-[#D7E2EA]">seamless experiences.</strong>
      </>
    ),
  },
  {
    Icon: Users,
    value: 'End to end',
    label: 'Research to handoff',
    body: (
      <>
        From user research and wireframes to{' '}
        <strong className="font-medium text-[#D7E2EA]">final handoff</strong> to
        developers.
      </>
    ),
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#0C0C0C] px-5 pb-16 pt-20 sm:px-8 sm:pb-20 sm:pt-24 md:px-10 md:pt-28"
    >
      <OrbitBadge className="absolute left-[3%] top-[4%] hidden h-16 w-16 lg:block xl:h-[104px] xl:w-[104px]" />
      <DotGrid cols={5} rows={7} className="absolute left-[2%] top-[46%] hidden h-24 w-16 lg:block xl:h-32 xl:w-24" />
      <DotGrid cols={7} rows={6} className="absolute right-[3%] top-[16%] hidden h-24 w-28 lg:block xl:h-28 xl:w-32" />

      <div className="relative mx-auto max-w-6xl">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:items-center lg:gap-14">
          <div className="flex w-full flex-col gap-6 lg:w-[52%]">
            <FadeIn delay={0} y={20}>
              <span className="inline-flex items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/25 px-3.5 py-1.5">
                  <span className="text-[0.72rem] font-medium tracking-[0.12em] text-[#D7E2EA]">
                    01
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D7E2EA]/80" />
                </span>
                <svg viewBox="0 0 12 16" className="h-3 w-2.5" aria-hidden="true">
                  <path d="M3 2l6 6-6 6" fill="none" stroke="#D7E2EA" strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="text-xs font-medium uppercase tracking-[0.18em] text-[#D7E2EA]/85 sm:text-sm">
                  About me
                </span>
              </span>
            </FadeIn>

            <FadeIn
              as="h2"
              delay={0.05}
              y={40}
              className="font-black uppercase leading-[0.82] tracking-tight text-white"
              style={{ fontSize: 'clamp(3rem, 8.4vw, 112px)' }}
            >
              About <span className="hero-heading">me</span>
            </FadeIn>

            <FadeIn
              as="div"
              delay={0.15}
              y={24}
              className="flex flex-col font-light leading-[1.75] text-[#D7E2EA]/70"
              style={{ fontSize: 'clamp(0.9rem, 1.45vw, 1.1rem)' }}
            >
              {PARAGRAPH.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </FadeIn>

            <FadeIn delay={0.25} y={20} className="relative inline-flex flex-col pt-2">
              <span
                className="signature leading-none text-[#D7E2EA]"
                style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)' }}
              >
                Sampath Kumar
              </span>
              <svg viewBox="0 0 260 18" className="-mt-2 ml-6 h-4 w-56" aria-hidden="true">
                <path
                  d="M4 12C60 4 150 3 232 8c10 .6 18 2 24 4"
                  fill="none"
                  stroke="#D7E2EA"
                  strokeOpacity="0.75"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </FadeIn>
          </div>

          <FadeIn delay={0.2} y={30} x={40} duration={0.9} className="w-full lg:w-[48%]">
            <div className="relative mx-auto max-w-[430px]">
              <EllipseOrbit className="absolute left-1/2 top-[62%] h-[60%] w-[142%] -translate-x-1/2 -translate-y-1/2" />

              <div className="relative overflow-hidden rounded-[30px] border border-[#D7E2EA]/16 bg-gradient-to-b from-[#D7E2EA]/[0.07] to-[#D7E2EA]/[0.01] px-6 pt-6">
                <Float duration={7}>
                  <img
                    src={`${import.meta.env.BASE_URL}images/portrait-wave.png`}
                    alt=""
                    aria-hidden="true"
                    className="w-full select-none"
                    draggable={false}
                  />
                </Float>
              </div>

              <IconChip className="absolute -right-3 top-[22%] h-12 w-12 sm:-right-5 sm:h-14 sm:w-14">
                <Pencil size={18} strokeWidth={1.6} />
              </IconChip>
              <IconChip className="absolute -right-2 bottom-[12%] h-12 w-12 sm:-right-4 sm:h-14 sm:w-14">
                <Sparkles size={18} strokeWidth={1.6} />
              </IconChip>
            </div>
          </FadeIn>
        </div>

        <ul className="mt-14 grid list-none grid-cols-1 gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
          {CARDS.map(({ Icon, value, label, body }, i) => (
            <FadeIn
              as="li"
              key={label}
              delay={0.1 + i * 0.1}
              y={30}
              className="group flex flex-col gap-4 rounded-[20px] border border-[#D7E2EA]/12 bg-gradient-to-b from-[#D7E2EA]/[0.06] to-[#D7E2EA]/[0.02] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#D7E2EA]/30 sm:p-6"
            >
              <span className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#D7E2EA]/18 bg-[#D7E2EA]/[0.05] text-[#D7E2EA]/75 transition-colors duration-300 group-hover:text-[#D7E2EA] sm:h-14 sm:w-14">
                  <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span
                    className="font-bold leading-none text-white"
                    style={{ fontSize: 'clamp(1.15rem, 2vw, 1.6rem)' }}
                  >
                    {value}
                  </span>
                  <span className="text-[0.65rem] font-medium uppercase tracking-[0.14em] text-[#D7E2EA]/70">
                    {label}
                  </span>
                </span>
              </span>

              <span className="text-sm font-light leading-relaxed text-[#D7E2EA]/55">
                {body}
              </span>

              <span className="mt-auto flex items-center gap-2 pt-3">
                <span className="h-2 w-2 rounded-full bg-[#D7E2EA]/85" />
                <span className="h-px flex-1 bg-gradient-to-r from-[#D7E2EA]/35 to-transparent" />
              </span>
            </FadeIn>
          ))}
        </ul>

        <FadeIn delay={0.2} y={16} className="mt-12 flex justify-center sm:mt-14">
          <ScrollCue />
        </FadeIn>
      </div>
    </section>
  );
}
