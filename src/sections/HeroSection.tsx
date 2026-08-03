import { useState, useEffect, useRef } from 'react';
import FadeIn from '../components/FadeIn';
import Magnet from '../components/Magnet';
import ContactButton from '../components/ContactButton';
import Float from '../components/Float';
import Decor from '../components/Decor';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function HeroSection() {
  const [wavePhase, setWavePhase] = useState<'entering' | 'idle' | 'hovering'>(
    'entering'
  );
  const [hoverTick, setHoverTick] = useState(0);
  const waveRef = useRef<HTMLDivElement>(null);

  // After hi wave finishes, switch to idle
  useEffect(() => {
    const timer = setTimeout(() => setWavePhase('idle'), 3600);
    return () => clearTimeout(timer);
  }, []);

  const handleMouseEnter = () => {
    if (wavePhase !== 'entering') {
      setWavePhase('hovering');
      setHoverTick((t) => t + 1);
    }
  };

  const handleAnimationEnd = () => {
    if (wavePhase === 'hovering') {
      setWavePhase('idle');
    }
  };

  // Re-trigger hover animation on each mouse enter by keying the img
  const armKey = wavePhase === 'hovering' ? `arm-hover-${hoverTick}` : 'arm-idle';

  return (
    <section
      className="relative flex h-screen flex-col overflow-hidden bg-[#0C0C0C]"
      style={{ overflowX: 'clip' }}
    >
      {/* — Floating decor elements — */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
      >
        <Float
          duration={7}
          delay={0}
          className="absolute left-[6%] top-[18%] w-20 opacity-35 max-md:hidden"
        >
          <Decor shape="ring" />
        </Float>
        <Float
          duration={9}
          delay={1.2}
          className="absolute right-[8%] top-[22%] w-16 opacity-25 max-md:hidden"
        >
          <Decor shape="dots" />
        </Float>
        <Float
          duration={8}
          delay={0.6}
          className="absolute left-[5%] bottom-[32%] w-12 opacity-20 max-md:hidden"
        >
          <Decor shape="donut" />
        </Float>
        <Float
          duration={6}
          delay={2}
          className="absolute right-[4%] bottom-[25%] w-14 opacity-20 max-md:hidden"
        >
          <Decor shape="square" />
        </Float>
      </div>

      {/* — Navigation — */}
      <FadeIn
        as="nav"
        delay={0}
        y={-20}
        className="relative z-30 shrink-0 px-6 pt-6 md:px-10 md:pt-8"
      >
        <ul className="flex list-none justify-between">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-sm font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70 md:text-lg lg:text-[1.4rem]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </FadeIn>

      {/* — Heading — */}
      <div className="relative z-20 shrink-0 overflow-hidden">
        <FadeIn
          as="h1"
          delay={0.15}
          y={40}
          className="hero-heading mt-4 w-full whitespace-nowrap text-center text-[8.6vw] font-black uppercase leading-none tracking-tight sm:mt-3 md:mt-2"
        >
          Hi, i&apos;m sampath kumar
        </FadeIn>
      </div>

      {/* — Main hero content — */}
      <div className="relative min-h-0 flex-1 pt-4">
        {/* Glow behind character */}
        <div
          aria-hidden="true"
          className="pulse-glow pointer-events-none absolute left-1/2 top-1/2 h-[70vh] w-[70vh] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(215, 226, 234, 0.09) 0%, rgba(12, 12, 12, 0) 70%)',
          }}
        />

        {/* Wave figure */}
        <FadeIn
          delay={0.6}
          y={30}
          className="pointer-events-none absolute inset-x-0 bottom-0 flex h-full items-end justify-center"
        >
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
            className="flex h-full items-end"
            contentClassName="flex h-full items-end"
          >
            <div
              ref={waveRef}
              className="wave-figure relative h-full max-h-[56vh] sm:max-h-full"
              style={{ aspectRatio: '1037 / 1092' }}
              onMouseEnter={handleMouseEnter}
            >
              <img
                src={`${import.meta.env.BASE_URL}images/wave-body.png`}
                alt="Sampath Kumar"
                className="absolute inset-0 h-full w-full select-none object-contain object-bottom"
                draggable={false}
              />
              <img
                key={armKey}
                src={`${import.meta.env.BASE_URL}images/wave-arm.png`}
                alt=""
                aria-hidden="true"
                className={`wave-hand ${wavePhase} absolute inset-0 h-full w-full select-none object-contain object-bottom`}
                draggable={false}
                onAnimationEnd={handleAnimationEnd}
              />
            </div>
          </Magnet>
        </FadeIn>

        {/* — Bottom bar — */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-6 px-6 pb-7 sm:pb-8 md:px-10 md:pb-10">
          <FadeIn
            as="p"
            delay={0.35}
            y={20}
            className="pointer-events-auto max-w-[160px] font-light uppercase leading-snug tracking-wide text-[#D7E2EA] sm:max-w-[220px] md:max-w-[260px]"
            style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
          >
            a ui/ux designer working on apps, ai products, and websites, from first
            sketch to final handoff
          </FadeIn>

          <FadeIn delay={0.5} y={20} className="pointer-events-auto">
            <ContactButton />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
