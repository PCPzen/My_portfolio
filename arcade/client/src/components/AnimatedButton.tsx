import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function AnimatedButton({
  to,
  children,
}: {
  to: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.08, filter: "brightness(1.2)" }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 300, damping: 15 }}
      className="inline-block"
    >
      <Link
        to={to}
        className="
          relative px-6 py-3 rounded-xl font-semibold text-white
          bg-cyan-600 hover:bg-cyan-500
          shadow-[0_0_20px_rgba(34,211,238,0.4)]
          overflow-hidden transition-all duration-300
        "
      >
        {/* เอฟเฟกต์แสงพาดผ่าน */}
        <span
          className="
            absolute inset-0 w-full h-full
            bg-gradient-to-r from-transparent via-white/30 to-transparent
            opacity-0 group-hover:opacity-100
            translate-x-[-100%] group-hover:translate-x-[100%]
            transition-all duration-700 ease-in-out
          "
        ></span>

        {/* ข้อความปุ่ม */}
        <span className="relative z-10">{children}</span>
      </Link>
    </motion.div>
  );
}
