import { useState } from "react";

type Artist = { name: string; genre: string; time: string; tier: "headliner" | "featured" | "support" };

const artists: { day: string; acts: Artist[] }[] = [
  {
    day: "Day 1 — Friday",
    acts: [
      { name: "AURORA BLAZE", genre: "Electronic / House", time: "11:00 PM", tier: "headliner" },
      { name: "CIRCUIT BREAKER", genre: "Techno", time: "9:00 PM", tier: "featured" },
      { name: "NOVA SYNDICATE", genre: "Drum & Bass", time: "7:30 PM", tier: "featured" },
      { name: "ECHO DRIFT", genre: "Ambient", time: "6:00 PM", tier: "support" },
      { name: "PIXEL STORM", genre: "Electro Pop", time: "5:00 PM", tier: "support" },
    ],
  },
  {
    day: "Day 2 — Saturday",
    acts: [
      { name: "ZERO GRAVITY", genre: "Progressive House", time: "11:00 PM", tier: "headliner" },
      { name: "NEON PROPHET", genre: "Synthwave", time: "9:00 PM", tier: "featured" },
      { name: "DARK MATTER", genre: "Industrial Techno", time: "7:30 PM", tier: "featured" },
      { name: "LUNAR TIDES", genre: "Deep House", time: "6:00 PM", tier: "support" },
      { name: "CHROME PULSE", genre: "Future Bass", time: "5:00 PM", tier: "support" },
    ],
  },
  {
    day: "Day 3 — Sunday",
    acts: [
      { name: "SOLARIS", genre: "Trance", time: "11:00 PM", tier: "headliner" },
      { name: "VELOCITY X", genre: "Hardstyle", time: "9:00 PM", tier: "featured" },
      { name: "PHANTOM WAVE", genre: "Dubstep", time: "7:30 PM", tier: "featured" },
      { name: "STELLAR FLUX", genre: "Chillstep", time: "6:00 PM", tier: "support" },
      { name: "PRISM BREAK", genre: "Glitch Hop", time: "5:00 PM", tier: "support" },
    ],
  },
];

const tierStyles: Record<string, string> = {
  headliner: "text-3xl md:text-5xl gradient-text font-black",
  featured: "text-xl md:text-2xl text-foreground font-bold",
  support: "text-base md:text-lg text-muted-foreground font-medium",
};

const LineupSection = () => {
  const [activeDay, setActiveDay] = useState(0);

  return (
    <section id="lineup" className="section-padding relative">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-16">
          <p className="text-primary font-heading text-sm tracking-[0.3em] uppercase mb-3">The Artists</p>
          <h2 className="text-4xl md:text-6xl font-heading font-black gradient-text">LINEUP</h2>
        </div>

        {/* Day tabs */}
        <div className="flex justify-center gap-2 md:gap-4 mb-12">
          {artists.map((d, i) => (
            <button
              key={i}
              onClick={() => setActiveDay(i)}
              className={`font-heading text-xs md:text-sm tracking-wider uppercase px-4 md:px-6 py-3 rounded-lg transition-all duration-300 ${
                activeDay === i
                  ? "btn-neon"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {d.day}
            </button>
          ))}
        </div>

        {/* Artist list */}
        <div className="space-y-4">
          {artists[activeDay].acts.map((a, i) => (
            <div
              key={a.name}
              className="glass-card p-4 md:p-6 flex items-center justify-between group hover:border-primary/30 transition-all duration-300"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="flex-1">
                <h3 className={`${tierStyles[a.tier]} font-heading tracking-wider`}>{a.name}</h3>
                <p className="text-muted-foreground text-sm mt-1">{a.genre}</p>
              </div>
              <div className="text-right">
                <span className="text-primary font-heading text-sm md:text-base">{a.time}</span>
                {a.tier === "headliner" && (
                  <span className="block text-xs text-secondary uppercase tracking-widest mt-1">★ Headliner</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LineupSection;
