import AnimatedButton from "@/components/AnimatedButton";
import GlowCard from "@/components/GlowCard";
import CyberBackground from "@/components/CyberBackground"; // ✅ ใช้เฉพาะหน้า Home

export default function Home(){
  return (
    <div className="relative min-h-screen text-white overflow-hidden">
      {/* พื้นหลังตาข่าย cyber เฉพาะหน้านี้ */}
      <CyberBackground />

      {/* layer แสงนุ่ม ๆ ช่วยให้อ่านง่ายขึ้น */}
      <div className="absolute inset-0 pointer-events-none
                       bg-[radial-gradient(circle_at_50%_30%,rgba(34,211,238,0.12),transparent_60%)]" />

      {/* HERO */}
      <section className="max-w-5xl mx-auto px-6 pt-28 pb-16 text-center relative z-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          Build • Play • Ship
        </div>

        <h1 className="mt-6 text-5xl font-extrabold leading-tight gradient-text drop-shadow-[0_0_24px_rgba(0,255,255,0.25)]">
          Ultra Arcade — React + Phaser
        </h1>
        <p className="mt-4 text-zinc-300 max-w-2xl mx-auto">
          Learn-by-building. Beautiful UI, smooth animations, and real 2D gameplay.
        </p>

        <div className="mt-8 flex items-center justify-center gap-4">
          <AnimatedButton to="/games">🎮 View Games</AnimatedButton>
          <a
            href="https://phaser.io/"
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 transition-all duration-300 hover:scale-105"
          >
            Phaser Docs
          </a>
        </div>

        {/* floating controller emoji */}
        <div className="mt-12 text-6xl float-slow drop-shadow-[0_8px_24px_rgba(168,85,247,.35)]">🎮</div>
      </section>

      {/* FEATURES */}
      <section className="max-w-5xl mx-auto px-6 pb-24 grid sm:grid-cols-2 lg:grid-cols-3 gap-5 relative z-10">
        <GlowCard title="Phaser 3 Engine" desc="Physics, sprites, collisions — ready for action." icon={<span>⚙️</span>} />
        <GlowCard title="Tailwind UI" desc="Design fast with utility-first styles." icon={<span>🎨</span>} />
        <GlowCard title="Responsive + Mobile" desc="Looks great on desktop and phones." icon={<span>📱</span>} />
        <GlowCard title="Score & Storage" desc="Best score saved locally, server-ready." icon={<span>🏆</span>} />
        {/* ✅ FIX: แก้ไขจาก GGlowCard เป็น GlowCard */}
        <GlowCard title="Router-based Pages" desc="Clean routes for Home & Arcade." icon={<span>🧭</span>} />
        <GlowCard title="Extendable Scenes" desc="Add Platformer or Puzzle scenes easily." icon={<span>🧩</span>} />
      </section>
    </div>
  );
}

