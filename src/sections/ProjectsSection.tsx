import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import { PenTool, Smartphone, Palette, Layers, Component, Wand2, ArrowUpRight } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import BrowserFrame from '../components/BrowserFrame';

const TOOL_ICONS: Record<string, typeof PenTool> = {
  Figma: PenTool,
  Wireframing: Layers,
  'Design System': Component,
  'Auto Layout': Component,
  Prototyping: Wand2,
  Responsive: Smartphone,
  Branding: Palette,
};

type Project = {
  number: string;
  name: string;
  category: string;
  kind: string;
  href: string;
  domain: string;
  blurb: string;
  tools: string[];
  hero: string;
  detailA: string;
  detailB: string;
};

const PROJECTS: Project[] = [
  {
    number: '01',
    name: 'Spinabot',
    category: 'AI Product Website',
    kind: 'Client',
    href: 'https://www.spinabot.com/',
    domain: 'spinabot.com',
    blurb:
      'Reworked the navigation and page flow so a first-time visitor gets what the product does within a few seconds, then built a type and spacing system reused across every page.',
    tools: ['Figma', 'Wireframing', 'Design System'],
    hero: `${import.meta.env.BASE_URL}images/p1-a.png`,
    detailA: `${import.meta.env.BASE_URL}images/p1-c.png`,
    detailB: `${import.meta.env.BASE_URL}images/p1-b.png`,
  },
  {
    number: '02',
    name: 'Brigade',
    category: 'AI Product Website',
    kind: 'Client',
    href: 'https://brigade.spinabot.com/',
    domain: 'brigade.spinabot.com',
    blurb:
      'A self-hosted AI product with a lot of technical surface area. Built a reusable Auto Layout component library so it stayed approachable and easy to extend as features grew.',
    tools: ['Figma', 'Auto Layout', 'Prototyping'],
    hero: `${import.meta.env.BASE_URL}images/p2-a.png`,
    detailA: `${import.meta.env.BASE_URL}images/p2-c.png`,
    detailB: `${import.meta.env.BASE_URL}images/p2-b.png`,
  },
  {
    number: '03',
    name: 'GrowthSpace',
    category: 'Marketing Website',
    kind: 'Personal',
    href: 'https://www.figma.com/design/S8dgZ5enMqTUO78QTmG3eq/Untitled?node-id=0-1&p=f&t=xDB3DmbiT2Xhv5qy-0',
    domain: 'growthspace — figma',
    blurb:
      'A marketing site built around one idea: hold the branding together at every screen size. Layout, type, and spacing all set to survive the drop from desktop to phone.',
    tools: ['Figma', 'Responsive', 'Branding'],
    hero: `${import.meta.env.BASE_URL}images/p3-c.png`,
    detailA: `${import.meta.env.BASE_URL}images/p3-a.png`,
    detailB: `${import.meta.env.BASE_URL}images/p3-b.png`,
  },
];

function ProjectCard({
  project,
  index,
  total,
  progress,
}: {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const targetScale = 1 - (total - 1 - index) * 0.04;
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);

  return (
    <motion.article
      style={{
        scale,
        top: `calc(var(--stack-top) + ${index * 28}px)`,
        transformOrigin: 'top center',
        zIndex: index + 1,
      }}
      className="group sticky mb-[40vh] w-full overflow-hidden rounded-[32px] border border-[#D7E2EA]/25 bg-[#0F0F0F] p-4 shadow-[0_-12px_44px_-10px_rgba(0,0,0,0.95)] last:mb-0 sm:rounded-[40px] sm:p-6 md:rounded-[48px] md:p-8"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            'linear-gradient(90deg, rgba(215,226,234,0) 0%, rgba(215,226,234,0.55) 50%, rgba(215,226,234,0) 100%)',
        }}
      />

      <div className="flex flex-col gap-6 lg:flex-row lg:gap-8">
        <div className="flex w-full flex-col gap-5 lg:w-[35%]">
          <div className="flex items-start gap-4">
            <span
              className="hero-heading shrink-0 font-black leading-[0.8]"
              style={{ fontSize: 'clamp(3rem, 6vw, 84px)' }}
            >
              {project.number}
            </span>
            <span className="mt-1 inline-flex flex-wrap gap-2">
              <span className="rounded-full border border-[#D7E2EA]/20 px-3 py-1 text-[0.6rem] font-light uppercase tracking-[0.18em] text-[#D7E2EA]/60">
                {project.kind}
              </span>
              <span className="rounded-full border border-[#D7E2EA]/20 px-3 py-1 text-[0.6rem] font-light uppercase tracking-[0.18em] text-[#D7E2EA]/60">
                {project.category}
              </span>
            </span>
          </div>

          <h3
            className="font-medium uppercase leading-none tracking-tight text-[#D7E2EA]"
            style={{ fontSize: 'clamp(1.6rem, 3.4vw, 2.8rem)' }}
          >
            {project.name}
          </h3>

          <p
            className="max-w-md font-light leading-relaxed text-[#D7E2EA]/55"
            style={{ fontSize: 'clamp(0.85rem, 1.3vw, 1.05rem)' }}
          >
            {project.blurb}
          </p>

          <span aria-hidden="true" className="h-[3px] w-14 rounded-full bg-[#D7E2EA]/40" />

          <ul className="flex list-none flex-wrap gap-2">
            {project.tools.map((tool) => {
              const Icon = TOOL_ICONS[tool] ?? Layers;
              return (
                <li
                  key={tool}
                  className="flex items-center gap-2 rounded-lg border border-[#D7E2EA]/12 bg-[#D7E2EA]/[0.04] px-3 py-2"
                >
                  <Icon size={14} strokeWidth={1.5} aria-hidden="true" className="text-[#D7E2EA]/55" />
                  <span className="text-[0.62rem] font-light uppercase tracking-wider text-[#D7E2EA]/60">
                    {tool}
                  </span>
                </li>
              );
            })}
          </ul>

          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group/cta mt-auto flex items-center justify-between gap-4 rounded-2xl border border-[#D7E2EA]/20 bg-[#D7E2EA]/[0.03] p-4 transition-all duration-300 hover:border-[#D7E2EA]/45 hover:bg-[#D7E2EA]/[0.07] sm:p-5"
          >
            <span className="flex min-w-0 flex-col gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D7E2EA]/25 text-[#D7E2EA]/70 transition-colors duration-300 group-hover/cta:border-[#D7E2EA]/60 group-hover/cta:text-[#D7E2EA]">
                <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="text-sm font-medium uppercase tracking-widest text-[#D7E2EA]">
                  Live project
                </span>
                <span className="text-[0.7rem] font-light text-[#D7E2EA]/45">
                  Open the live site
                </span>
              </span>
            </span>
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D7E2EA]/25 text-[#D7E2EA]/70 transition-all duration-300 group-hover/cta:border-[#D7E2EA] group-hover/cta:bg-[#D7E2EA] group-hover/cta:text-[#0C0C0C]">
              <ArrowUpRight size={18} strokeWidth={2} aria-hidden="true" />
            </span>
          </a>
        </div>

        <div className="flex w-full flex-col gap-3 lg:w-[65%] sm:gap-4">
          <BrowserFrame
            src={project.hero}
            alt={`${project.name} — home page`}
            domain={project.domain}
            fit="contain"
          />
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <BrowserFrame
              src={project.detailA}
              alt={`${project.name} — interior section`}
              domain={project.domain}
              fit="cover"
              className="aspect-[4/3]"
            />
            <BrowserFrame
              src={project.detailB}
              alt={`${project.name} — detail view`}
              domain={project.domain}
              fit="cover"
              className="aspect-[4/3]"
            />
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 pb-24 pt-20 [--stack-top:4.5rem] sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:pt-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pt-32 md:[--stack-top:6.5rem]"
    >
      <FadeIn
        as="h2"
        delay={0}
        y={40}
        className="hero-heading mb-10 text-center font-black uppercase leading-none tracking-tight sm:mb-14"
        style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
      >
        Projects
      </FadeIn>

      <div ref={containerRef} className="mx-auto max-w-6xl">
        {PROJECTS.map((project, i) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={i}
            total={PROJECTS.length}
            progress={scrollYProgress}
          />
        ))}
        <div aria-hidden="true" className="h-[55vh]" />
      </div>
    </section>
  );
}
