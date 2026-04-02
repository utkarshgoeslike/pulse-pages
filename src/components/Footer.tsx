const Footer = () => (
  <footer className="border-t border-border py-8 px-4">
    <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
      <span className="font-heading text-lg font-bold gradient-text">NOVALUX</span>
      <p className="text-muted-foreground text-sm">© 2026 NOVALUX Festival. All rights reserved.</p>
      <div className="flex gap-6 text-xs font-heading tracking-wider uppercase text-muted-foreground">
        <a href="#" className="hover:text-primary transition-colors">Privacy</a>
        <a href="#" className="hover:text-primary transition-colors">Terms</a>
        <a href="#" className="hover:text-primary transition-colors">FAQ</a>
      </div>
    </div>
  </footer>
);

export default Footer;
