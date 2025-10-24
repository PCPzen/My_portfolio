export default function Background() {
  return (
    <div className="absolute inset-0 -z-10 pointer-events-none">
      {/* ท้องฟ้าไล่เฉด + ก้อนแสงนุ่ม */}
      <div className="cyber-sky" aria-hidden />

      {/* ตาข่าย cyber แบบ perspective */}
      <div className="cyber-mesh" aria-hidden>
        <div className="mesh-plane" />
      </div>

      {/* วิกเน็ตเบามาก ให้โฟกัสกลาง */}
      <div className="cyber-vignette" aria-hidden />
    </div>
  );
}
