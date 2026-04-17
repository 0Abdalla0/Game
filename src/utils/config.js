export const CONFIG = {
  theme: "cyberpunk",
  // Ensure the date format is ISO 8601 for best cross-browser countdown stability
  eventDate: "2026-05-20T19:00:00",
  details: {
    title: "MISSION: BIRTHDAY 2026",
    subtitle: "Agent Abdalla's Level Up Ceremony",
    story:
      "A new anomaly has been detected. Your presence is required at HQ to stabilize the timeline.",
    location: "Neo-Cairo District 5",
    // Replace the '0' with your actual Google Maps CID or Share URL
    mapLink: "https://maps.app.goo.gl/example",
    dressCode: "Tech-wear / Neon Casual",
  },
  styles: {
    primary: "#00f3ff", // Cyber Cyan
    secondary: "#ff00ff", // Neon Magenta
    background: "#0a0a0a", // Deep Space Black
    font: "'Orbitron', sans-serif",
  },
  // If using a local file in 'public' folder, use: window.location.origin + "/music.mp3"
  music: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
};
