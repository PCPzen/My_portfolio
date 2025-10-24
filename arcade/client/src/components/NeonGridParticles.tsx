import { useEffect, useRef } from "react";

/**
 * NeonGridOnly:
 * - พื้นหลังกริดนีออน ลื่นตา ไม่ใส่อนุภาค/ลูกบอล
 * - คมชัดตาม devicePixelRatio
 * - เคลื่อนไหวช้า ๆ ด้วย offset ของเส้นกริด
 */
export default function NeonGridParticles() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let frame = 0;
    let raf = 0;

    // รองรับจอ HiDPI
    const DPR = Math.max(1, Math.min(2, window.devicePixelRatio || 1));

    function resize() {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      canvas.width = Math.floor(w * DPR);
      canvas.height = Math.floor(h * DPR);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    }

    function draw() {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;

      // เคลียร์พื้นหลัง
      ctx.clearRect(0, 0, w, h);

      // ไล่สีพื้นหลังนุ่ม ๆ (ฟ้า->ม่วง)
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, "rgba(0, 180, 255, 0.10)");
      bg.addColorStop(1, "rgba(180, 0, 255, 0.10)");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // วาดกริดเอียงเล็กน้อย + เลื่อนช้า ๆ
      const spacing = 48;
      const t = frame * 0.0035; // ความเร็วเคลื่อนไหว
      ctx.save();
      ctx.translate(w / 2, h * 0.65);
      ctx.rotate(-0.35);
      ctx.globalAlpha = 0.28;

      // แนวตั้ง
      ctx.strokeStyle = "rgba(0, 255, 255, 0.35)";
      for (let x = -w; x <= w; x += spacing) {
        ctx.beginPath();
        ctx.moveTo(x + ((t * spacing) % spacing), -h * 2);
        ctx.lineTo(x + ((t * spacing) % spacing), h * 2);
        ctx.stroke();
      }

      // แนวนอน
      ctx.strokeStyle = "rgba(168, 85, 247, 0.25)";
      for (let y = -h; y <= h; y += spacing) {
        ctx.beginPath();
        ctx.moveTo(-w * 2, y + ((t * spacing) % spacing));
        ctx.lineTo(w * 2, y + ((t * spacing) % spacing));
        ctx.stroke();
      }
      ctx.restore();

      // Vignette เบา ๆ ให้ขอบมืดลงเล็กน้อย โฟกัสการ์ดกลางหน้า
      const grad = ctx.createRadialGradient(
        w / 2,
        h / 2,
        Math.min(w, h) * 0.2,
        w / 2,
        h / 2,
        Math.max(w, h) * 0.8
      );
      grad.addColorStop(0, "rgba(0,0,0,0)");
      grad.addColorStop(1, "rgba(0,0,0,0.35)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      frame++;
      raf = requestAnimationFrame(draw);
    }

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();
    draw();

    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      className="absolute inset-0 -z-10 w-full h-full"
      style={{
        // เพิ่ม contrast/saturate เล็กน้อยให้เส้นกริดชัดขึ้น
        filter: "contrast(110%) saturate(110%)",
      }}
    />
  );
}
