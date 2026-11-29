type ProjectCardProps = {
  name: string;
  sector: string;
  result: string;
  url: string;
  tone: string;
  label: string;
  index?: number;
};

export function ProjectCard({
  name,
  sector,
  result,
  url,
  tone,
  label,
  index,
}: ProjectCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className="group project-card block overflow-hidden border border-[var(--athar-gray-light)] bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--athar-black)]"
    >
      <div
        className="relative h-40 overflow-hidden md:h-48"
        style={{ background: tone }}
      >
        <div className="absolute inset-0 opacity-20">
          <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full border border-white/40" />
          <div className="absolute -right-2 top-4 h-28 w-28 rounded-full border border-white/30" />
          <div className="absolute bottom-6 left-6 h-3 w-3 rounded-full bg-white/80" />
        </div>
        <div className="absolute inset-x-4 bottom-4 rounded-md border border-white/15 bg-white/10 p-3 backdrop-blur-[2px]">
          <div className="mb-2 flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-white/50" />
            <span className="h-2 w-2 rounded-full bg-white/35" />
            <span className="h-2 w-2 rounded-full bg-white/25" />
          </div>
          <p className="font-[family-name:var(--font-manrope)] text-xs font-semibold tracking-[0.08em] text-white/90 uppercase">
            {label}
          </p>
        </div>
        {typeof index === "number" ? (
          <span className="absolute right-4 top-4 font-[family-name:var(--font-manrope)] text-xs font-bold tracking-[0.12em] text-white/70">
            {String(index + 1).padStart(2, "0")}
          </span>
        ) : null}
      </div>
      <div className="p-5 md:p-6">
        <p className="font-[family-name:var(--font-manrope)] text-xs font-bold tracking-[0.12em] text-[var(--athar-teal)] uppercase">
          {sector}
        </p>
        <h3 className="mt-2 font-[family-name:var(--font-manrope)] text-xl font-bold tracking-[-0.02em] transition-colors group-hover:text-[var(--athar-teal)]">
          {name}
        </h3>
        <p className="mt-3 text-sm leading-6 text-[var(--athar-gray)]">{result}</p>
        <p className="mt-4 font-[family-name:var(--font-manrope)] text-sm font-semibold text-[var(--athar-black)]">
          View live →
        </p>
      </div>
    </a>
  );
}
