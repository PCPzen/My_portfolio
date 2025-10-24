import { ReactNode } from "react";

export default function GlowCard({
  title,
  desc,
  icon,
}: { title: string; desc: string; icon: ReactNode }) {
  return (
    <div className="tilt relative rounded-2xl border border-white/10 bg-white/5 p-5">
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-cyan-500/20 to-fuchsia-500/20 pointer-events-none" />
      <div className="relative flex items-start gap-3">
        <div className="bob text-cyan-300 text-2xl">{icon}</div>
        <div>
          <h3 className="text-white font-semibold">{title}</h3>
          <p className="text-zinc-300 text-sm mt-1">{desc}</p>
        </div>
      </div>
    </div>
  );
}
