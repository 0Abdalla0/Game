import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CONFIG } from "./utils/config";
import Intro from "./components/Intro";
import Hero from "./components/Hero";
import Countdown from "./components/Countdown";
import RSVP from "./components/RSVP";

export default function App() {
  const [isStarted, setIsStarted] = useState(false);

  // Sync configuration colors to CSS variables for Tailwind/CSS access
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--primary-color", CONFIG.styles.primary);
    root.style.setProperty("--secondary-color", CONFIG.styles.secondary);
  }, []);

  const startExperience = () => {
    setIsStarted(true);
    // Audio initialization requires user interaction
    const audio = new Audio(CONFIG.music);
    audio.volume = 0.4;
    audio.loop = true;
    audio.play().catch((err) => console.warn("Audio play blocked:", err));
  };

  return (
    <div className="bg-black text-white min-h-screen selection:bg-cyan-500 overflow-x-hidden font-sans">
      <AnimatePresence>
        {!isStarted && <Intro onStart={startExperience} />}
      </AnimatePresence>

      {isStarted && (
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          {/* Hero Section - Level 0 */}
          <section className="h-screen flex items-center justify-center">
            <Hero />
          </section>

          {/* Mission Briefing - Level 1 */}
          <motion.section
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            className="py-24 px-6 max-w-4xl mx-auto text-center border-t border-gray-900"
          >
            <h2 className="text-cyan-400 font-mono mb-6 tracking-widest text-sm uppercase">
              {">"} MISSION_STORYLINE
            </h2>
            <p className="text-2xl md:text-3xl font-light leading-relaxed">
              {CONFIG.details.story}
            </p>
          </motion.section>

          {/* Timeline - Level 2 */}
          <section className="py-24 flex flex-col items-center gap-12 bg-zinc-950/50">
            <h2 className="text-pink-500 font-mono tracking-[0.3em] uppercase text-xs">
              Synchronizing Chronometer
            </h2>
            <Countdown />
          </section>

          {/* Coordinates & Protocol - Level 3 */}
          <section className="py-24 px-10 grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <div className="group border-l-2 border-cyan-500 pl-8 py-4 hover:bg-cyan-500/5 transition-colors">
              <h3 className="text-sm font-mono text-cyan-500 mb-2 uppercase tracking-widest">
                Coordinates
              </h3>
              <p className="text-3xl font-bold mb-6">
                {CONFIG.details.location}
              </p>
              <a
                href={CONFIG.details.mapLink}
                target="_blank"
                rel="noreferrer"
                className="inline-block border border-white px-8 py-2 text-xs font-bold hover:bg-white hover:text-black transition-all"
              >
                ENGAGE NAVIGATION
              </a>
            </div>

            <div className="group border-l-2 border-pink-500 pl-8 py-4 hover:bg-pink-500/5 transition-colors">
              <h3 className="text-sm font-mono text-pink-500 mb-2 uppercase tracking-widest">
                Deployment Protocol
              </h3>
              <p className="text-3xl font-bold">{CONFIG.details.dressCode}</p>
            </div>
          </section>

          {/* Comms Link - Level 4 */}
          <section className="py-24 bg-gradient-to-t from-cyan-950/20 to-transparent">
            <RSVP />
          </section>

          <footer className="py-12 text-center opacity-20 font-mono text-[10px] uppercase tracking-[0.8em]">
            Protocol established 2026 // No unauthorized access
          </footer>
        </motion.main>
      )}
    </div>
  );
}
