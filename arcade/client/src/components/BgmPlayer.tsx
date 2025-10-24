import { useEffect, useRef, useState } from "react";

const KEY = "ua_bgm_on";

export default function BgmPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [on, setOn] = useState(localStorage.getItem(KEY) === "1");

  useEffect(() => {
    const a = audioRef.current!;
    a.volume = 0.12; // เบาๆ
    a.loop = true;
    if (on) a.play().catch(() => {}); // บราวเซอร์บางตัวต้อง gesture ก่อน
    else a.pause();
    localStorage.setItem(KEY, on ? "1" : "0");
  }, [on]);

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <audio ref={audioRef} src="/assets/bgm/synthwave-loop.mp3" preload="auto" />
      <button
        onClick={() => setOn(!on)}
        className="px-3 py-2 rounded-lg bg-white/10 border border-white/10 hover:bg-white/20 text-sm backdrop-blur"
        title="Background music"
      >
        {on ? "🔊 BGM On" : "🔈 BGM Off"}
      </button>
    </div>
  );
}
