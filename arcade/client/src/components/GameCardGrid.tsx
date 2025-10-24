import GameCardNeo from "@/components/GameCardNeo";

const GAMES = [
  {
    title: "Neon Shooter",
    desc: "ยิงศัตรูในโลกไซเบอร์ด้วยความเร็วแสง!",
    img: "https://i.ibb.co/pnRftFr/shooter.jpg",
    hue: 180,
    to: "/arcade/shooter",
    tag: "Action"
  },
  {
    title: "Pixel Racer",
    desc: "ขับรถผ่านเมืองอนาคตที่เต็มไปด้วยแสงสี",
    img: "https://i.ibb.co/qBkHzhW/racer.jpg",
    hue: 320,
    to: "/arcade/racer",
    tag: "Speed"
  },
  {
    title: "Tower Logic",
    desc: "ไขปริศนาเพื่อปีนหอคอยอัจฉริยะ",
    img: "https://i.ibb.co/2hN4gWL/tower.jpg",
    hue: 60,
    to: "/arcade/tower",
    tag: "Puzzle"
  },
  {
    title: "Synth Runner",
    desc: "หนีออกจากโลกจำลองภายใต้ระบบ AI",
    img: "https://i.ibb.co/mNwJm3N/runner.jpg",
    hue: 260,
    to: "/arcade/runner",
    tag: "Escape"
  },
  {
    title: "Code Defender",
    desc: "ปกป้องเครือข่ายจากไวรัสในโลกไซเบอร์",
    img: "https://i.ibb.co/xjMrvVY/defender.jpg",
    hue: 120,
    to: "/arcade/defender",
    tag: "Strategy"
  }
];

export default function GameCardGrid() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mt-10">
      {GAMES.map((g) => (
        <GameCardNeo key={g.title} {...g} />
      ))}
    </div>
  );
}
