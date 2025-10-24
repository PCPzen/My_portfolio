import { useRef, useEffect } from "react";
import { Link } from "react-router-dom";

type Props = {
  title: string;
  desc: string;
  img: string;
  hue?: number;   // ปรับโทนสีการ์ด (0-360)
  to: string;
  tag?: string;
};

export default function GameCardNeo({
  title,
  desc,
  img,
  hue = 190,
  to,
  tag,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useRef(false);

  // เคารพการตั้งค่า Reduce Motion ของผู้ใช้
  useEffect(() => {
    reduceMotion.current = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  }, []);

  // Parallax tilt ตามตำแหน่งเมาส์ (เบาลงกว่าของเดิม)
  function onMove(e: React.MouseEvent) {
    if (reduceMotion.current) return;
    const el = ref.current!;
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const dx = (e.clientX - cx) / r.width;
    const dy = (e.clientY - cy) / r.height;
    // ลดองศาให้สบายตา
    el.style.setProperty("--rx", `${(-dy * 2).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(dx * 3).toFixed(2)}deg`);
  }
  function onLeave() {
    const el = ref.current!;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  }

  return (
    <div
      ref={ref}
      role="article"
      aria-label={title}
      className="neo no-anim group h-[280px] sm:h-[300px]"
      style={{ ["--hue" as any]: hue }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {/* พื้นหลังแบบนิ่ง — ไม่มี transition/scale */}
      <div
        className="absolute inset-0 bg-cover bg-center mask-future"
        style={{ backgroundImage: `url(${img})` }}
        aria-hidden
      />

      {/* ชั้นตกแต่ง (ยังคงความโฮโล แต่ปิดอนิเมด้วย .no-anim ผ่าน CSS) */}
      <div className="neo-glow" aria-hidden />
      <div className="neo-border" aria-hidden />
      <div className="neo-scan" aria-hidden />
      <div className="neo-shine" aria-hidden />
      <span className="neo-corner lt" aria-hidden />
      <span className="neo-corner rt" aria-hidden />
      <span className="neo-corner lb" aria-hidden />
      <span className="neo-corner rb" aria-hidden />

      {/* เนื้อหา */}
      <div className="relative z-10 h-full p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          {tag && (
            <span className="badge">
              <span>⚡</span>
              {tag}
            </span>
          )}
          <span className="text-xs opacity-70">Holo v1</span>
        </div>

        <div>
          <h3 className="text-2xl font-extrabold tracking-wide drop-shadow">
            {title}
          </h3>
          <p className="text-zinc-200/85 text-sm mt-1 max-w-[90%]">{desc}</p>

          <div className="mt-4">
            <Link
              to={to}
              className="px-4 py-2 rounded-lg font-semibold text-white
                         bg-[hsl(var(--hue)_95%_50%)] hover:bg-[hsl(var(--hue)_95%_60%)]
                         shadow-lg shadow-[hsl(var(--hue)_95%_60%_/_0.35)] pulse-glow"
            >
              Play Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
