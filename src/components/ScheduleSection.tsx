import { Clock, MapPin, Music } from "lucide-react";

const stages = [
  {
    name: "MAIN STAGE",
    icon: Music,
    color: "neon-text-cyan",
    events: [
      { time: "5:00 PM", act: "Gates Open", desc: "Welcome Experience" },
      { time: "6:00 PM", act: "Opening Set", desc: "Ambient vibes to set the mood" },
      { time: "7:30 PM", act: "Featured Acts", desc: "Rising stars of electronic music" },
      { time: "9:00 PM", act: "Main Act", desc: "Unforgettable live performance" },
      { time: "11:00 PM", act: "Headliner", desc: "The moment you've been waiting for" },
    ],
  },
  {
    name: "NEON DOME",
    icon: MapPin,
    color: "neon-text-magenta",
    events: [
      { time: "5:30 PM", act: "Art Installation Tour", desc: "Immersive visual journey" },
      { time: "7:00 PM", act: "DJ Set", desc: "Underground techno vibes" },
      { time: "9:30 PM", act: "Laser Show", desc: "360° laser experience" },
      { time: "11:30 PM", act: "Secret Guest", desc: "Surprise performance" },
    ],
  },
  {
    name: "CHILL ZONE",
    icon: Clock,
    color: "text-neon-violet",
    events: [
      { time: "5:00 PM", act: "Sound Bath", desc: "Healing frequencies" },
      { time: "7:00 PM", act: "Acoustic Session", desc: "Stripped-back performances" },
      { time: "9:00 PM", act: "Stargazing DJ", desc: "Lo-fi beats under the sky" },
    ],
  },
];

const ScheduleSection = () => (
  <section id="schedule" className="section-padding bg-muted/30">
    <div className="container mx-auto max-w-6xl">
      <div className="text-center mb-16">
        <p className="text-primary font-heading text-sm tracking-[0.3em] uppercase mb-3">Plan Your Night</p>
        <h2 className="text-4xl md:text-6xl font-heading font-black gradient-text">SCHEDULE</h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {stages.map((stage) => (
          <div key={stage.name} className="glass-card p-6">
            <div className="flex items-center gap-3 mb-6">
              <stage.icon className={`w-6 h-6 ${stage.color}`} />
              <h3 className={`font-heading text-lg font-bold tracking-wider ${stage.color}`}>{stage.name}</h3>
            </div>

            <div className="space-y-4">
              {stage.events.map((ev) => (
                <div key={ev.time + ev.act} className="border-l-2 border-border pl-4 hover:border-primary transition-colors">
                  <span className="text-xs font-heading text-primary tracking-wider">{ev.time}</span>
                  <p className="text-foreground font-semibold text-sm">{ev.act}</p>
                  <p className="text-muted-foreground text-xs">{ev.desc}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ScheduleSection;
