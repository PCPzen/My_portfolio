import { motion, AnimatePresence } from "framer-motion";

export default function PageLoader({ show }: { show: boolean }) {
  return (
    <>
      {/* ─ Overlay แบบมี Spinner ─ */}
      <AnimatePresence>
        {show && (
          <motion.div
            key="page-loader"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] grid place-items-center bg-black/50 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="px-6 py-4 rounded-2xl border border-white/15 
                         bg-gradient-to-b from-zinc-900/80 to-black/80 shadow-2xl"
            >
              <div className="flex items-center gap-3">
                <Spinner />
                <div>
                  <div className="font-semibold">Loading…</div>
                  <div className="text-xs text-zinc-400">
                    Preparing your arcade
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─ เส้นโหลดด้านบน ─ */}
      <div
        className="fixed top-0 left-0 right-0 z-[70] h-0.5 overflow-hidden"
        aria-hidden
      >
        <div
          className={`h-full bg-cyan-400 transition-all duration-500 ${
            show ? "w-full" : "w-0"
          }`}
          style={{ boxShadow: "0 0 16px rgba(34,211,238,.6)" }}
        />
      </div>
    </>
  );
}

function Spinner() {
  return (
    <div className="relative w-8 h-8">
      <div className="absolute inset-0 rounded-full border-2 border-cyan-400/30" />
      <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-cyan-400 animate-spin" />
    </div>
  );
}
