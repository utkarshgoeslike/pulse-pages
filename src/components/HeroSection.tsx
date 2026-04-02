import { useEffect, useState } from "react";
import heroBg from "@/assets/hero-bg.jpg";

const EVENT_DATE = new Date("2026-08-15T20:00:00");

const calcTimeLeft = () => {
  const diff = EVENT_DATE.getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
  };
};

const CountdownUnit = ({ value, label }: { value: number; label: string }) => (
  <div className="flex flex-col items-center">
    <div className="glass-card px-4 py-3 md:px-6 md:py-4 min-w-[70px] md:min-w-[90px] text-center animate-glow-pulse">
      <span className="text-3xl md:text-5xl font-heading font-bold neon-text-cyan">
        {String(value).padStart(2, "0")}
      </span>
    </div>
    <span className="text-xs md:text-sm text-muted-foreground mt-2 uppercase tracking-widest font-heading">
      {label}
    </span>
  </div>
);

const HeroSection = () => {
  const [time, setTime] = useState(calcTimeLeft);

  useEffect(() => {
    const id = setInterval(() => setTime(calcTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="Concert atmosphere" className="w-full h-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 bg-background/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <p className="text-sm md:text-base uppercase tracking-[0.3em] text-primary font-heading mb-4 animate-fade-in">
          August 15-17, 2026 • Los Angeles
        </p>

        <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-heading font-black mb-6 leading-none">
          <span className="gradient-text">NOVA</span>
          <span className="neon-text-magenta">LUX</span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 font-light" style={{ animationDelay: "0.2s" }}>
          Three nights of electrifying performances, immersive art, and unforgettable experiences under the stars
        </p>

        {/* Countdown */}
        <div className="flex justify-center gap-3 md:gap-6 mb-12">
          <CountdownUnit value={time.days} label="Days" />
          <CountdownUnit value={time.hours} label="Hours" />
          <CountdownUnit value={time.minutes} label="Mins" />
          <CountdownUnit value={time.seconds} label="Secs" />
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#tickets" className="btn-neon text-base">
            Get Your Tickets
          </a>
          <a href="#lineup" className="btn-outline-neon text-base">
            View Lineup
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <div className="w-6 h-10 rounded-full border-2 border-primary/40 flex items-start justify-center pt-2">
          <div className="w-1.5 h-3 rounded-full bg-primary animate-pulse-glow" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
