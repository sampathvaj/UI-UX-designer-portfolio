import FadeIn from '../components/FadeIn';

const SERVICES = [
  {
    number: '01',
    name: 'UI Design',
    description:
      'Interface design for mobile and web. Layout, type, colour, and all the states that get forgotten until QA.',
  },
  {
    number: '02',
    name: 'UX Research',
    description:
      'User flows, competitor teardowns, and usability testing, so decisions come from watching people use the thing.',
  },
  {
    number: '03',
    name: 'Design Systems',
    description:
      'Component libraries built with auto layout and variants. Keeps a product consistent as it grows and makes handoff less painful.',
  },
  {
    number: '04',
    name: 'Web Design',
    description:
      'Websites designed with a real eye on how they will be built, not just how they look in Figma.',
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="rounded-t-[40px] bg-white px-5 py-20 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <FadeIn
        as="h2"
        delay={0}
        y={40}
        className="mb-16 text-center font-black uppercase leading-none tracking-tight text-[#0C0C0C] sm:mb-20 md:mb-28"
        style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
      >
        Services
      </FadeIn>

      <ul className="mx-auto max-w-5xl list-none">
        {SERVICES.map((service, i) => (
          <FadeIn
            as="li"
            key={service.number}
            delay={i * 0.1}
            y={30}
            className="flex flex-col gap-4 py-8 sm:flex-row sm:items-start sm:gap-8 sm:py-10 md:gap-12 md:py-12"
            style={{
              borderTop: i === 0 ? 'none' : '1px solid rgba(12, 12, 12, 0.15)',
            }}
          >
            <span
              className="shrink-0 font-black leading-none text-[#0C0C0C]"
              style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
            >
              {service.number}
            </span>

            <span className="flex flex-col gap-3 pt-1 sm:pt-2 md:gap-4">
              <span
                className="font-medium uppercase leading-tight text-[#0C0C0C]"
                style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
              >
                {service.name}
              </span>
              <span
                className="max-w-2xl font-light leading-relaxed text-[#0C0C0C] opacity-60"
                style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
              >
                {service.description}
              </span>
            </span>
          </FadeIn>
        ))}
      </ul>
    </section>
  );
}
