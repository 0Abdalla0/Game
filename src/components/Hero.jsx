// src/components/Hero.jsx
import { motion } from "framer-motion";
import { CONFIG } from "../utils/config";

export default function Hero() {
  return (
    <div className="text-center">
      <motion.h1
        animate={{ scale: [0.95, 1], opacity: [0, 1] }}
        className="text-6xl md:text-8xl font-black tracking-tighter mb-4 glitch-text"
        style={{ color: CONFIG.styles.primary }}
      >
        {CONFIG.details.title}
      </motion.h1>
      <p className="text-xl md:text-2xl font-mono text-gray-500 uppercase tracking-widest">
        {CONFIG.details.subtitle}
      </p>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="mt-20 opacity-40 text-sm font-mono"
      >
        [ SCROLL TO SYNC ]
      </motion.div>
    </div>
  );
}
