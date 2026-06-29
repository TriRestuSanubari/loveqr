import type { IconType } from "react-icons";

export function StatsCard({
  label,
  value,
  icon: Icon,
  tone,
}: {
  label: string;
  value: string | number;
  icon: IconType;
  tone: string;
}) {
  return (
    <div className="rounded-[1.75rem] border border-white/80 bg-white/75 p-5 shadow-[0_24px_80px_rgba(244,114,182,0.14)] backdrop-blur">
      <div className={`grid size-12 place-items-center rounded-2xl ${tone}`}>
        <Icon className="text-xl" />
      </div>
      <p className="mt-6 text-sm font-medium text-zinc-500">{label}</p>
      <p className="mt-1 text-3xl font-black text-zinc-950">{value}</p>
    </div>
  );
}
