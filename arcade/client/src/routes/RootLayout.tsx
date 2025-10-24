import { Outlet, NavLink, useNavigation } from "react-router-dom";
// ไม่ใส่ CyberBackground ที่นี่ เพื่อให้พื้นหลัง Cyber แสดงเฉพาะหน้า Home

export default function RootLayout() {
  const nav = useNavigation();
  const isLoading = nav.state === "loading";

  return (
    <div className="relative min-h-dvh bg-[#070B12] text-white overflow-hidden">
      {/* Navbar */}
      <header className="fixed top-0 inset-x-0 z-50 bg-black/30 backdrop-blur border-b border-white/10">
        <nav className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <NavLink to="/" className="font-extrabold tracking-wide text-cyan-300">
            ULTRA ARCADE
          </NavLink>

          {/* เหลือ Home / Games / Leaderboard ตามที่ขอ */}
          <div className="flex gap-4 text-sm">
            <NavLink to="/" className={({ isActive }) => linkCls(isActive)}>Home</NavLink>
            <NavLink to="/games" className={({ isActive }) => linkCls(isActive)}>Games</NavLink>
            <NavLink to="/leaderboard" className={({ isActive }) => linkCls(isActive)}>Leaderboard</NavLink>
          </div>
        </nav>
      </header>

      {/* เส้นโหลดหน้า */}
      <PageLoader show={isLoading} />

      {/* เนื้อหา */}
      <main className="pt-16 relative z-10">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-white/10 relative z-10">
        <div className="max-w-6xl mx-auto px-4 py-8 text-sm text-zinc-400 flex items-center justify-between">
          <p>© {new Date().getFullYear()} Ultra Arcade</p>
          <div className="flex gap-4">
            <a className="hover:text-white" href="#" rel="noreferrer">GitHub</a>
            <a className="hover:text-white" href="#" rel="noreferrer">Discord</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function linkCls(active: boolean) {
  return [
    "px-3 py-1 rounded-md transition-all duration-300",
    active ? "bg-white/10 text-white" : "hover:bg-white/5 text-zinc-300",
  ].join(" ");
}

// ── local import at bottom to avoid import cycles
import PageLoader from "@/components/PageLoader";
