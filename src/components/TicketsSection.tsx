import { Check } from "lucide-react";

const tiers = [
  {
    name: "GENERAL",
    price: "$149",
    highlight: false,
    perks: ["3-day festival access", "Main stage entry", "Food court access", "Festival app access"],
  },
  {
    name: "VIP",
    price: "$349",
    highlight: true,
    perks: [
      "Everything in General",
      "VIP Skylounge access",
      "Priority entry & fast lanes",
      "Exclusive merch pack",
      "Complimentary drinks",
      "Meet & greet lottery",
    ],
  },
  {
    name: "PLATINUM",
    price: "$799",
    highlight: false,
    perks: [
      "Everything in VIP",
      "Backstage access",
      "Private viewing deck",
      "Artist meet & greet guaranteed",
      "Luxury shuttle service",
      "After-party pass",
      "Lifetime NOVALUX membership",
    ],
  },
];

const TicketsSection = () => (
  <section id="tickets" className="section-padding bg-muted/30">
    <div className="container mx-auto max-w-6xl">
      <div className="text-center mb-16">
        <p className="text-primary font-heading text-sm tracking-[0.3em] uppercase mb-3">Secure Your Spot</p>
        <h2 className="text-4xl md:text-6xl font-heading font-black gradient-text">TICKETS</h2>
        <p className="text-muted-foreground mt-4">Early bird pricing — limited availability</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {tiers.map((t) => (
          <div
            key={t.name}
            className={`rounded-2xl p-8 flex flex-col transition-transform duration-300 hover:scale-[1.03] ${
              t.highlight
                ? "neon-border bg-card relative overflow-hidden"
                : "glass-card"
            }`}
          >
            {t.highlight && (
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent" />
            )}
            <h3 className={`font-heading text-lg font-bold tracking-widest mb-1 ${t.highlight ? "neon-text-cyan" : "text-foreground"}`}>
              {t.name}
            </h3>
            <div className="mb-6">
              <span className="text-4xl md:text-5xl font-heading font-black text-foreground">{t.price}</span>
              <span className="text-muted-foreground text-sm ml-2">/ person</span>
            </div>
            <ul className="space-y-3 flex-1 mb-8">
              {t.perks.map((p) => (
                <li key={p} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <Check className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  {p}
                </li>
              ))}
            </ul>
            <button className={t.highlight ? "btn-neon w-full text-sm" : "btn-outline-neon w-full text-sm"}>
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default TicketsSection;
