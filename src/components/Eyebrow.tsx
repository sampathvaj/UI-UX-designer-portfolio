export default function Eyebrow({ index, label }: { index: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-3">
      <span className="rounded-full border border-[#D7E2EA]/25 px-3 py-1 text-[0.65rem] font-medium tracking-[0.18em] text-[#D7E2EA]/70">
        {index}
      </span>
      <span className="h-1 w-1 rounded-full bg-[#D7E2EA]/40" />
      <span className="text-[0.65rem] font-light uppercase tracking-[0.22em] text-[#D7E2EA]/50 sm:text-xs">
        {label}
      </span>
    </span>
  );
}
