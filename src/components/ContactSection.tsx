import { Mail, MapPin, Instagram, Twitter } from "lucide-react";

const ContactSection = () => (
  <section id="contact" className="section-padding">
    <div className="container mx-auto max-w-4xl">
      <div className="text-center mb-16">
        <p className="text-primary font-heading text-sm tracking-[0.3em] uppercase mb-3">Get In Touch</p>
        <h2 className="text-4xl md:text-6xl font-heading font-black gradient-text">CONTACT</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Info */}
        <div className="space-y-8">
          <div>
            <h3 className="font-heading text-lg font-bold text-foreground mb-2">Venue</h3>
            <div className="flex items-start gap-3 text-muted-foreground">
              <MapPin className="w-5 h-5 text-primary mt-0.5" />
              <div>
                <p>Los Angeles Convention Center</p>
                <p className="text-sm">1201 S Figueroa St, LA, CA 90015</p>
              </div>
            </div>
          </div>
          <div>
            <h3 className="font-heading text-lg font-bold text-foreground mb-2">Email</h3>
            <div className="flex items-center gap-3 text-muted-foreground">
              <Mail className="w-5 h-5 text-primary" />
              <a href="mailto:hello@novalux.live" className="hover:text-primary transition-colors">hello@novalux.live</a>
            </div>
          </div>
          <div>
            <h3 className="font-heading text-lg font-bold text-foreground mb-2">Follow Us</h3>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full glass-card flex items-center justify-center hover:bg-primary/20 transition-colors">
                <Instagram className="w-5 h-5 text-primary" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass-card flex items-center justify-center hover:bg-primary/20 transition-colors">
                <Twitter className="w-5 h-5 text-primary" />
              </a>
            </div>
          </div>
        </div>

        {/* Form */}
        <form className="glass-card p-6 space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="text-xs font-heading text-muted-foreground tracking-wider uppercase block mb-1">Name</label>
            <input
              type="text"
              className="w-full bg-muted/50 border border-border rounded-lg px-4 py-3 text-foreground text-sm focus:outline-none focus:border-primary transition-colors"
              placeholder="Your name"
            />
          </div>
          <div>
            <label className="text-xs font-heading text-muted-foreground tracking-wider uppercase block mb-1">Email</label>
            <input
              type="email"
              className="w-full bg-muted/50 border border-border rounded-lg px-4 py-3 text-foreground text-sm focus:outline-none focus:border-primary transition-colors"
              placeholder="your@email.com"
            />
          </div>
          <div>
            <label className="text-xs font-heading text-muted-foreground tracking-wider uppercase block mb-1">Message</label>
            <textarea
              rows={4}
              className="w-full bg-muted/50 border border-border rounded-lg px-4 py-3 text-foreground text-sm focus:outline-none focus:border-primary transition-colors resize-none"
              placeholder="Your message..."
            />
          </div>
          <button type="submit" className="btn-neon w-full text-sm">Send Message</button>
        </form>
      </div>
    </div>
  </section>
);

export default ContactSection;
