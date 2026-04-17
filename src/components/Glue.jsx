import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CONFIG } from "./utils/config";
import Intro from "./components/Intro";
import Hero from "./components/Hero";
import Countdown from "./components/Countdown";
import RSVP from "./components/RSVP";

export default function App() {
  const [isStarted, setIsStarted] = useState(false);

  // Audio Handler
  const startExperience = () => {
    setIsStarted(true);
    const audio = new Audio(CONFIG.music);
    audio.volume = 0.5;
    audio.loop = true;
    audio.play().catch((e) => console.log("Audio blocked until interaction"));
  };

  return (
    <div className="bg-black text-white min-h-screen selection:bg-cyan-500">
      <AnimatePresence>
        {!isStarted && <Intro onStart={startExperience} />}
      </AnimatePresence>

      {isStarted && (
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="relative"
        >
          {/* Hero Section */}
          <section className="h-screen flex items-center justify-center border-b border-gray-800">
            <Hero />
          </section>

          {/* Level 1: The Timeline */}
          <motion.section
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="py-32 flex flex-col items-center gap-8 bg-gradient-to-b from-black to-gray-900"
          >
            <h2 className="text-cyan-400 font-mono italic tracking-widest text-xl">
              {"//"} SYSTEM_COUNTDOWN
            </h2>
            <Countdown />
          </motion.section>

          {/* Level 2: The Coordinates */}
          <section className="py-20 px-10 grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
            <div className="border-l-4 border-cyan-500 pl-6">
              <h3 className="text-4xl font-black mb-4 uppercase">Location</h3>
              <p className="text-gray-400 text-lg mb-6">
                {CONFIG.details.location}
              </p>
              <a
                href={CONFIG.details.mapLink}
                className="inline-block bg-white text-black px-6 py-2 font-bold hover:bg-cyan-400 transition-colors"
              >
                OPEN MAPS
              </a>
            </div>
            <div className="border-l-4 border-magenta-500 pl-6">
              <h3 className="text-4xl font-black mb-4 uppercase">Protocol</h3>
              <p className="text-gray-400 text-lg">
                {CONFIG.details.dressCode}
              </p>
            </div>
          </section>

          {/* Final Level: RSVP */}
          <RSVP />

          <footer className="py-10 text-center opacity-30 font-mono text-xs uppercase tracking-[0.5em]">
            Decoded by Gemini • 2026
          </footer>
        </motion.main>
      )}
    </div>
  );
}
