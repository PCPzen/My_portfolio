// src/routes/Leaderboard.tsx
import { motion } from "framer-motion";
import { topScores } from "@/lib/score";

export default function Leaderboard() {
  const data = [
    { name: "PlayerOne", score: 9990 },
    { name: "CyberFox", score: 8500 },
    { name: "NovaBlade", score: 7200 },
    { name: "Z3R0", score: 6900 },
    { name: "AiShadow", score: 6300 },
  ];

  

  return (
    <div className="relative min-h-screen text-white flex flex-col items-center pt-24 px-6">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-5xl font-extrabold mb-8 gradient-text drop-shadow-[0_0_20px_#0ff]"
      >
        Leaderboard
      </motion.h1>

      <div className="w-full max-w-2xl backdrop-blur-sm bg-white/5 border border-cyan-400/20 rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(0,255,255,0.15)]">
        <table className="w-full text-left text-zinc-300">
          <thead className="bg-cyan-400/10 text-cyan-300 uppercase text-sm">
            <tr>
              <th className="py-3 px-4">Rank</th>
              <th className="py-3 px-4">Player</th>
              <th className="py-3 px-4 text-right">Score</th>
            </tr>
          </thead>
          <tbody>
            {data.map((p, i) => (
              <motion.tr
                key={p.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="border-t border-white/10 hover:bg-cyan-400/5 transition"
              >
                <td className="py-3 px-4 text-cyan-300 font-bold">#{i + 1}</td>
                <td className="py-3 px-4">{p.name}</td>
                <td className="py-3 px-4 text-right font-semibold">{p.score}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-zinc-500 text-sm mt-6">Last updated: {new Date().toLocaleDateString()}</p>
    </div>
  );
}
