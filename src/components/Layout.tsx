import { useState, useEffect } from "react";
import { Outlet, Link } from "react-router-dom";
import { CAFE_CONFIG, getLiveStatus } from "@/config/cafeData";
import { 
  Phone, 
  MapPin, 
  Clock, 
  Star, 
  Menu as MenuIcon, 
  X, 
  ShoppingBag, 
  ExternalLink,
  ChevronUp,
  Instagram,
  Facebook,
  Mail
} from "lucide-react";

export default function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const status = getLiveStatus();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Menu", href: "#menu" },
    { name: "Signatures", href: "#signature" },
    { name: "About", href: "#about" },
    { name: "Gallery", href: "#gallery" },
    { name: "Reviews", href: "#reviews" },
    { name: "Visit Us", href: "#visit" },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground font-sans">
      {/* Top Banner with Phone & Hours */}
      <div className="bg-secondary text-secondary-foreground text-xs py-2 px-4 sm:px-8 flex flex-wrap items-center justify-between gap-2 border-b border-secondary/20">
        <div className="flex items-center gap-4 flex-wrap">
          <span className="flex items-center gap-1.5 font-medium">
            <MapPin className="w-3.5 h-3.5 text-primary" />
            {CAFE_CONFIG.address}
          </span>
          <span className="hidden md:inline-flex items-center gap-1.5 opacity-90">
            <Clock className="w-3.5 h-3.5 text-primary" />
            {CAFE_CONFIG.hours.weekday}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {/* Live Open Status Indicator */}
          <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${status.badgeColor}`}>
            <span className={`w-2 h-2 rounded-full ${status.isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
            {status.statusText}
          </span>

          <a 
            href={CAFE_CONFIG.phoneTel} 
            className="hidden sm:inline-flex items-center gap-1 font-semibold hover:text-primary transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-primary" />
            {CAFE_CONFIG.phone}
          </a>
        </div>
      </div>

      {/* Sticky Main Header */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/95 backdrop-blur-md shadow-sm border-b border-border py-3" : "bg-background py-4"
      }`}>
        <div className="w-container mx-auto flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-serif text-2xl font-bold group-hover:scale-105 transition-transform">
              F
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-2xl md:text-3xl font-bold tracking-tight text-foreground leading-none">
                Flowvitality
              </span>
              <span className="text-[10px] tracking-widest uppercase font-semibold text-muted-foreground">
                Geraldton • Healthy Café
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors py-1 relative group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary rounded-full transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Header Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={CAFE_CONFIG.phoneTel}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-full border border-border bg-card hover:bg-muted text-foreground transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-primary" />
              <span>Call Us</span>
            </a>

            <a
              href="#order"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-full bg-primary text-primary-foreground shadow-md hover:opacity-95 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Order Now</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl border border-border bg-card text-foreground hover:bg-muted"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-b border-border bg-card/95 backdrop-blur-xl px-6 py-6 mt-3 shadow-xl animate-in slide-in-from-top-2">
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between pb-3 border-b border-border">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${status.badgeColor}`}>
                  <span className={`w-2 h-2 rounded-full ${status.isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
                  {status.statusText}
                </span>
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  4.5★ (246 reviews)
                </span>
              </div>

              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-medium text-foreground hover:text-primary py-1"
                >
                  {link.name}
                </a>
              ))}

              <div className="pt-3 border-t border-border flex flex-col gap-2.5">
                <a
                  href={CAFE_CONFIG.phoneTel}
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-border bg-background text-sm font-semibold text-foreground"
                >
                  <Phone className="w-4 h-4 text-primary" />
                  <span>Call {CAFE_CONFIG.phone}</span>
                </a>

                <a
                  href="#order"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-primary text-primary-foreground text-sm font-bold shadow-md"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Order Takeaway & Delivery</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Page Outlet */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Floating Mobile Sticky CTA */}
      <div className="sm:hidden fixed bottom-4 left-4 right-4 z-40 bg-card/95 backdrop-blur-md p-2.5 rounded-2xl border border-border shadow-2xl flex items-center gap-2">
        <a
          href={CAFE_CONFIG.phoneTel}
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-border bg-background text-xs font-semibold text-foreground"
        >
          <Phone className="w-3.5 h-3.5 text-primary" />
          <span>Call</span>
        </a>
        <a
          href="#order"
          className="flex-[2] flex items-center justify-center gap-2 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-bold shadow-md"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Order Takeaway</span>
        </a>
      </div>

      {/* Site Footer */}
      <footer className="bg-secondary text-secondary-foreground pt-16 pb-12 border-t border-secondary/20 relative overflow-hidden" data-webild-section="Footer" data-section="footer">
        <div className="w-container mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-secondary-foreground/15">
            {/* Column 1: Brand Info & Logo */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-full bg-primary/20 text-primary flex items-center justify-center font-serif text-2xl font-bold">
                  F
                </div>
                <span className="font-serif text-3xl font-bold text-secondary-foreground">
                  Flowvitality
                </span>
              </div>
              <p className="text-xs text-secondary-foreground/80 leading-relaxed">
                Geraldton’s coastal haven for sunny energy, artisanal specialty coffee, slow-cooked brisket, organic açai bowls, and fresh healthy living.
              </p>
              
              {/* Social Icons */}
              <div className="flex items-center gap-3 pt-2">
                <a 
                  href={CAFE_CONFIG.social.instagram} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-secondary-foreground/10 hover:bg-primary hover:text-primary-foreground text-secondary-foreground flex items-center justify-center transition-colors"
                  aria-label="Flowvitality on Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a 
                  href={CAFE_CONFIG.social.facebook} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-secondary-foreground/10 hover:bg-primary hover:text-primary-foreground text-secondary-foreground flex items-center justify-center transition-colors"
                  aria-label="Flowvitality on Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a 
                  href={CAFE_CONFIG.social.googleReviews} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-secondary-foreground/10 hover:bg-primary hover:text-primary-foreground text-secondary-foreground flex items-center justify-center transition-colors"
                  aria-label="Flowvitality Google Reviews"
                >
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                </a>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="flex flex-col gap-3">
              <h4 className="font-serif text-lg font-bold text-secondary-foreground">Quick Links</h4>
              <ul className="flex flex-col gap-2 text-xs text-secondary-foreground/80">
                <li><a href="#menu" className="hover:text-primary transition-colors">Full Food & Drinks Menu</a></li>
                <li><a href="#signature" className="hover:text-primary transition-colors">Signature Brisket & Bowls</a></li>
                <li><a href="#about" className="hover:text-primary transition-colors">Our Geraldton Story</a></li>
                <li><a href="#gallery" className="hover:text-primary transition-colors">Instagram Gallery</a></li>
                <li><a href="#reviews" className="hover:text-primary transition-colors">Customer Reviews</a></li>
                <li><a href="#visit" className="hover:text-primary transition-colors">Location & Opening Hours</a></li>
              </ul>
            </div>

            {/* Column 3: Contact Info */}
            <div className="flex flex-col gap-3">
              <h4 className="font-serif text-lg font-bold text-secondary-foreground">Contact Info</h4>
              <div className="flex flex-col gap-2.5 text-xs text-secondary-foreground/80">
                <a 
                  href={CAFE_CONFIG.googleMapsUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-start gap-2 hover:text-primary transition-colors"
                >
                  <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>{CAFE_CONFIG.address}</span>
                </a>
                <a 
                  href={CAFE_CONFIG.phoneTel} 
                  className="flex items-center gap-2 hover:text-primary transition-colors"
                >
                  <Phone className="w-4 h-4 text-primary shrink-0" />
                  <span>{CAFE_CONFIG.phone}</span>
                </a>
                <a 
                  href={`mailto:${CAFE_CONFIG.email}`} 
                  className="flex items-center gap-2 hover:text-primary transition-colors"
                >
                  <Mail className="w-4 h-4 text-primary shrink-0" />
                  <span>{CAFE_CONFIG.email}</span>
                </a>

                <div className="pt-2 flex items-center gap-2">
                  <a 
                    href={CAFE_CONFIG.orderLinks.uberEats} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="px-3 py-1.5 rounded-lg bg-card/10 hover:bg-card/20 text-[11px] font-semibold text-secondary-foreground transition-colors flex items-center gap-1"
                  >
                    <span>Uber Eats</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <a 
                    href={CAFE_CONFIG.orderLinks.doorDash} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="px-3 py-1.5 rounded-lg bg-card/10 hover:bg-card/20 text-[11px] font-semibold text-secondary-foreground transition-colors flex items-center gap-1"
                  >
                    <span>DoorDash</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>

            {/* Column 4: Hours & Live Status */}
            <div className="flex flex-col gap-3">
              <h4 className="font-serif text-lg font-bold text-secondary-foreground">Opening Hours</h4>
              <div className="flex flex-col gap-2 text-xs text-secondary-foreground/80">
                <div className="flex items-center justify-between border-b border-secondary-foreground/10 pb-1.5">
                  <span>Monday – Friday</span>
                  <span className="font-medium text-secondary-foreground">{CAFE_CONFIG.hours.weekday}</span>
                </div>
                <div className="flex items-center justify-between border-b border-secondary-foreground/10 pb-1.5">
                  <span>Saturday – Sunday</span>
                  <span className="font-medium text-secondary-foreground">{CAFE_CONFIG.hours.weekend}</span>
                </div>
                <div className="pt-2">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${status.badgeColor}`}>
                    <span className={`w-2 h-2 rounded-full ${status.isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
                    {status.statusText}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-secondary-foreground/70">
            <p>© 2026 Flowvitality. All rights reserved.</p>

            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary-foreground/10 hover:bg-secondary-foreground/20 text-secondary-foreground transition-colors"
            >
              <span>Back to top</span>
              <ChevronUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
