import PhaserGame from "@/game/phaser/PhaserGame";

export default function Arcade() {
  return (
    <div
      className="
        flex flex-col items-center justify-center
        text-white
        px-6
        min-h-[calc(100dvh-4rem)]   /* ลบความสูง navbar ~64px (pt-16) */
        bg-transparent
      "
    >
      <h2 className="text-2xl font-bold mb-4 text-center">Shooter Game</h2>

      {/* กล่องหุ้มเกม ให้มีเส้นขอบ/โค้งนิดๆ และไม่ยืดเกินหน้าจอ */}
      <div className="w-full max-w-5xl">
        <div className="rounded-xl overflow-hidden border border-white/10 shadow-[0_0_40px_rgba(0,255,255,.06)]">
          <PhaserGame />
        </div>
      </div>
    </div>
  );
}
