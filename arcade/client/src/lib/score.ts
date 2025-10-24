export type ScoreRow = { name: string; game: string; score: number; ts: number };
const KEY = "ua_scores";

function read(): ScoreRow[] {
  try { return JSON.parse(localStorage.getItem(KEY) || "[]"); }
  catch { return []; }
}
function write(rows: ScoreRow[]) {
  localStorage.setItem(KEY, JSON.stringify(rows.slice(0, 100)));
}

export function addScore(row: ScoreRow) {
  const all = read();
  all.push(row);
  all.sort((a,b)=> b.score - a.score);
  write(all);
}

export function topScores(game?: string, limit = 10): ScoreRow[] {
  const all = read();
  return (game ? all.filter(r => r.game === game) : all).slice(0, limit);
}
