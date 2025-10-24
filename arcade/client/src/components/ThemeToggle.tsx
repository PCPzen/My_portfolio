import { useEffect, useState } from "react";

const KEY = "ua_theme"; // 'dark' | 'light'
function apply(theme: "dark" | "light") {
  const root = document.documentElement;
  if (theme === "dark") root.classList.add("dark");
  else root.classList.remove("dark");
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">(
    (localStorage.getItem(KEY) as any) || "dark"
  );

  useEffect(() => { apply(theme); localStorage.setItem(KEY, theme); }, [theme]);

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="px-3 py-1 rounded-md border border-white/10 bg-white/5 hover:bg-white/10 text-sm"
      title="Toggle theme"
    >
      {theme === "dark" ? "🌙 Dark" : "☀️ Light"}
    </button>
  );
}
