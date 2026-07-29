export default function BrowserFrame({
  src,
  alt,
  domain,
  fit = 'cover',
  className = '',
}: {
  src: string;
  alt: string;
  domain: string;
  fit?: 'cover' | 'contain';
  className?: string;
}) {
  return (
    <figure
      className={`flex flex-col overflow-hidden rounded-[20px] border border-[#D7E2EA]/15 bg-[#161616] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)] sm:rounded-[24px] ${className}`}
    >
      <div className="flex shrink-0 items-center gap-3 px-3 py-2 sm:px-4 sm:py-2.5">
        <span className="flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#D7E2EA]/25 sm:h-2.5 sm:w-2.5" />
          <span className="h-2 w-2 rounded-full bg-[#D7E2EA]/25 sm:h-2.5 sm:w-2.5" />
          <span className="h-2 w-2 rounded-full bg-[#D7E2EA]/25 sm:h-2.5 sm:w-2.5" />
        </span>
        <span className="min-w-0 flex-1 truncate rounded-full bg-[#D7E2EA]/[0.07] px-3 py-1 text-[0.6rem] font-light lowercase tracking-wide text-[#D7E2EA]/45 sm:text-[0.7rem]">
          {domain}
        </span>
      </div>
      <div className="min-h-0 flex-1 bg-white">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className={`h-full w-full ${fit === 'cover' ? 'object-cover object-top' : 'object-contain'}`}
        />
      </div>
    </figure>
  );
}
