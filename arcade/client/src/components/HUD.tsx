import { useEffect, useState } from "react";

/**
 * HUD:
 * - รับคะแนนปัจจุบันจาก parent (Arcade)
 * - ดึง best score จาก LocalStorage มาบอกผู้เล่น
 */
export default function HUD({ score = 0 }: { score?: number }) {
  const [best, setBest] = useState<number>(0);

  useEffect(() => {
    const v = Number(localStorage.getItem("ua_best_score") || 0);
    setBest(v);
  }, [score]); // อัปเดตเมื่อคะแนนเปลี่ยน (และเมื่อรีสตาร์ทเกม)

  return (
    <div className="pointer-events-none absolute left-0 top-0 w-full p-3 text-sm text-white">
      <div className="flex justify-between">
        <span className="font-mono">SCORE: {String(score).padStart(6, "0")}</span>
        <span className="font-mono opacity-80">BEST: {String(best).padStart(6, "0")}</span>
      </div>
    </div>
  );
}
