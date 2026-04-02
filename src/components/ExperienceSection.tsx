import { Sparkles, Eye, Zap, Headphones } from "lucide-react";
import patternBg from "@/assets/pattern-bg.jpg";

const experiences = [
  {
    icon: Eye,
    title: "360° Laser Dome",
    desc: "Step inside a fully immersive laser and projection mapped dome that reacts to the music in real time.",
  },
  {
    icon: Sparkles,
    title: "Interactive Art Installations",
    desc: "Touch-reactive sculptures and holographic displays created by world-renowned digital artists.",
  },
  {
    icon: Zap,
    title: "Silent Disco",
    desc: "Three channels, three DJs, one unforgettable night under LED-lit palm trees.",
  },
  {
    icon: Headphones,
    title: "VIP Skylounge",
    desc: "Elevated viewing platform with craft cocktails, private sets, and panoramic festival views.",
  },
];

const ExperienceSection = () => (
  <section id="experience" className="section-padding relative overflow-hidden">
    {/* Background pattern */}
    <div className="absolute inset-0 opacity-10">
      <img src={patternBg} alt="" className="w-full h-full object-cover" loading="lazy" width={1920} height={512} />
    </div>
    <div className="absolute inset-0 bg-background/90" />

    <div className="container mx-auto max-w-6xl relative z-10">
      <div className="text-center mb-16">
        <p className="text-secondary font-heading text-sm tracking-[0.3em] uppercase mb-3">Beyond Music</p>
        <h2 className="text-4xl md:text-6xl font-heading font-black gradient-text">THE EXPERIENCE</h2>
        <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
          NOVALUX isn't just a festival — it's a multi-sensory journey into sound, light, and connection.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        {experiences.map((exp, i) => (
          <div
            key={exp.title}
            className="glass-card p-8 group hover:scale-[1.02] transition-transform duration-300"
            style={{ animationDelay: `${i * 0.15}s` }}
          >
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
              <exp.icon className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-xl font-heading font-bold text-foreground mb-3">{exp.title}</h3>
            <p className="text-muted-foreground leading-relaxed text-sm">{exp.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ExperienceSection;
