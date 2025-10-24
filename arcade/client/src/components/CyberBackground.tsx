import { useEffect, useRef } from "react";

/**
 * CyberBackground
 * - วาดพื้นหลังตาข่าย neon grid + แสงเรือง
 * - เคลื่อนไหวเบา ๆ แบบ synthwave (ไม่ลายตา)
 */
export default function CyberBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let frame = 0;
    let raf = 0;

    const DPR = Math.max(1, Math.min(2, window.devicePixelRatio || 1));

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = canvas;
      canvas.width = w * DPR;
      canvas.height = h * DPR;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    };

    const draw = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      // 🔹 Gradient พื้นหลัง
      const gradient = ctx.createLinearGradient(0, 0, w, h);
      gradient.addColorStop(0, "#041026");
      gradient.addColorStop(1, "#120029");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);

      // 🔹 Neon Grid
      const spacing = 60;
      // ✅ Speed: ปรับจาก 0.015 เป็น 0.025 ให้เร็วขึ้น
      const t = frame * 0.025;
      ctx.save();
      ctx.translate(w / 2, h * 0.75);
      ctx.rotate(-0.4);
      // ✅ Brightness: ปรับ Alpha จาก 0.4 เป็น 0.5 ให้สว่างขึ้น
      ctx.globalAlpha = 0.5;

      for (let i = -20; i <= 20; i++) {
        const offset = (t % spacing);
        ctx.strokeStyle = "rgba(0,255,255,0.25)";
        ctx.beginPath();
        ctx.moveTo(i * spacing + offset, -h);
        ctx.lineTo(i * spacing + offset, h);
        ctx.stroke();

        ctx.strokeStyle = "rgba(168,85,247,0.25)";
        ctx.beginPath();
        ctx.moveTo(-w, i * spacing + offset);
        ctx.lineTo(w, i * spacing + offset);
        ctx.stroke();
      }

      ctx.restore();

      // 🔹 Glow light layer
      const glow = ctx.createRadialGradient(w / 2, h * 0.2, 0, w / 2, h * 0.2, w / 1.2);
      glow.addColorStop(0, "rgba(0,255,255,0.1)"); // (คงค่าเดิมไว้ หรือจะปรับเป็น 0.12 ก็ได้)
      glow.addColorStop(0.5, "rgba(168,85,247,0.05)");
      glow.addColorStop(1, "transparent");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      frame += 1;
      raf = requestAnimationFrame(draw);
    };

    resize();
    draw();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={ref}
      className="absolute inset-0 -z-10 w-full h-full"
      style={{
        // ✅ Brightness: ปรับ brightness จาก 1.1 เป็น 1.25
        filter: "blur(0.2px) brightness(1.25) contrast(1.05)",
      }}
    />
  );
}
