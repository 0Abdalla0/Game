// src/components/Intro.jsx
import { motion } from "framer-motion";

export default function Intro({ onStart }) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black text-cyan-400 p-6"
    >
      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="text-2xl font-mono mb-8 text-center"
      >
        {">"} INITIALIZING MISSION DATA...
      </motion.h2>
      <button
        onClick={onStart}
        className="px-8 py-3 border-2 border-cyan-400 hover:bg-cyan-400 hover:text-black transition-all font-bold tracking-widest uppercase"
      >
        Start Mission
      </button>
    </motion.div>
  );
}
