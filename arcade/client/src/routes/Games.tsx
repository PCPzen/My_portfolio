// src/routes/Games.tsx
import Background from "@/components/CyberBackground";
import GameCardNeo from "@/components/GameCardNeo";
// import GameCardGrid from "@/components/GameCardGrid"; // (ไม่ใช้ ลบทิ้งได้)
import NeonGridParticles from "@/components/NeonGridParticles";
import { motion } from "framer-motion";

export default function Games() {
  const cards = [
    {
      title: "Space Shooter",
      desc: "Endless waves, power-ups, and boss fights in deep space.",
      img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1400&auto=format&fit=crop",
      hue: 190,
      to: "/arcade",
      tag: "Arcade",
    },
    {
      title: "Puzzle Master",
      desc: "Tile logic and portals—solve under time pressure.",
      img: "https://images.unsplash.com/photo-1537202108838-e7072bad1927?q=80&w=1400&auto=format&fit=crop",
      hue: 270,
      to: "/arcade",
      tag: "Puzzle",
    },
    {
      title: "Runner Rush",
      desc: "Dash through neon highways. Dodge, slide, jump!",
      img: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1400&auto=format&fit=crop",
      hue: 25,
      to: "/arcade",
      tag: "Runner",
    },
    {
      title: "Sky Blocks",
      desc: "Vertical platformer with wind, springs, and traps.",
      img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1400&auto=format&fit=crop",
      hue: 210,
      to: "/arcade",
      tag: "Platform",
    },
    {
      title: "Neon Drift",
      desc: "Synthwave racing. Drift to charge turbo, beat the clock.",
      img: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1400&auto=format&fit=crop",
      hue: 320,
      to: "/arcade",
      tag: "Racing",
    },
  ];

  return (
    <div className="relative min-h-screen text-white overflow-hidden">
      {/* ✅ แก้ไขตรงนี้ครับ: 
        เปลี่ยนจาก <CyberBackground /> เป็น <Background /> 
        เพื่อให้ตรงกับชื่อที่ import ในบรรทัดที่ 1 
      */}
      <Background />
      <NeonGridParticles /> {/* พื้นหลัง Neon grid + particles */}

      {/* Animated Header */}
      <motion.header
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="pt-20 text-center relative"
      >
        <h1 className="text-6xl font-extrabold tracking-wide gradient-text mb-4 drop-shadow-[0_8px_24px_rgba(0,255,255,.25)]">
          Choose Your Game
        </h1>
        <p className="text-zinc-300/90 text-lg max-w-2xl mx-auto">
          Step into the neon arcade of the future — calm motion, clear focus.
        </p>
      </motion.header>

      {/* ✅ ตรงนี้ต้องเปิด <motion.section> ให้ถูกต้อง */}
      <motion.section
        className="max-w-7xl mx-auto px-6 py-20 grid gap-10 md:grid-cols-2 xl:grid-cols-3"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.15 },
          },
        }}
      >
        {cards.map((c) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <GameCardNeo {...c} />
          </motion.div>
        ))}
      </motion.section>

      {/* Floating glow effect */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(0,255,255,0.08),transparent_70%)] animate-pulse" />
    </div>
  );
}