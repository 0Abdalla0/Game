// src/components/RSVP.jsx
import { useState } from "react";

export default function RSVP() {
  const [status, setStatus] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Logic for EmailJS / Formspree here
    setStatus("MISSION ACCEPTED");
  };

  return (
    <section className="py-20 px-6 max-w-md mx-auto">
      <h3 className="text-3xl font-bold mb-8 text-center uppercase tracking-tighter">
        Confirm Attendance
      </h3>
      {status ? (
        <div className="text-green-400 border border-green-400 p-4 text-center animate-pulse">
          {status}! Check your comms (email) for updates.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="AGENT NAME"
            className="w-full bg-transparent border-b-2 border-gray-700 p-2 outline-none focus:border-cyan-400"
            required
          />
          <select className="w-full bg-black border-b-2 border-gray-700 p-2 outline-none focus:border-cyan-400">
            <option>I'M IN (DEPLOY)</option>
            <option>I'M OUT (ABORT)</option>
          </select>
          <button className="w-full bg-cyan-600 py-3 font-bold hover:bg-cyan-400 transition-colors">
            SUBMIT RESPONSE
          </button>
        </form>
      )}
    </section>
  );
}

