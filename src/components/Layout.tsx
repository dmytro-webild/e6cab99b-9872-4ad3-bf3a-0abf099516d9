import { useState, useEffect } from "react";
import { Outlet, Link } from "react-router-dom";
import { STORE_CONFIG, getLiveStatus } from "@/config/storeData";
import { 
  Phone, 
  MapPin, 
  Clock, 
  Star, 
  Menu as MenuIcon, 
  X, 
  ShoppingBag, 
  ChevronUp,
  Facebook,
  Utensils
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
    { name: "Full Menu", href: "#menu" },
    { name: "Fan Favourites", href: "#signatures" },
    { name: "How to Order", href: "#how-to-order" },
    { name: "Delivery", href: "#delivery" },
    { name: "Reviews", href: "#reviews" },
    { name: "Location & Hours", href: "#visit" },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground font-sans">
      {/* Top Banner with Phone & Hours */}
      <div className="bg-amber-400 text-stone-900 text-xs py-2 px-4 sm:px-8 flex flex-wrap items-center justify-between gap-2 border-b border-amber-500 font-semibold">
        <div className="flex items-center gap-4 flex-wrap">
          <span className="flex items-center gap-1.5 font-bold">
            <MapPin className="w-3.5 h-3.5 text-red-600" />
            {STORE_CONFIG.address}
          </span>
          <span className="hidden md:inline-flex items-center gap-1.5 opacity-90">
            <Clock className="w-3.5 h-3.5 text-red-600" />
            {STORE_CONFIG.hours.weekday}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {/* Live Open Status Indicator */}
          <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border ${status.badgeColor}`}>
            <span className={`w-2 h-2 rounded-full ${status.isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-amber-600'}`} />
            {status.statusText}
          </span>

          <a 
            href={STORE_CONFIG.phoneTel} 
            className="hidden sm:inline-flex items-center gap-1.5 font-extrabold text-red-700 hover:text-red-900 transition-colors bg-white/70 px-2.5 py-0.5 rounded-full border border-red-200"
          >
            <Phone className="w-3.5 h-3.5 text-red-600 fill-red-600" />
            <span>Call {STORE_CONFIG.phone}</span>
          </a>
        </div>
      </div>

      {/* Sticky Main Header */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/95 backdrop-blur-md shadow-md border-b border-border py-2.5" : "bg-background py-3.5"
      }`}>
        <div className="w-container mx-auto flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-red-600 text-white flex items-center justify-center font-serif text-2xl font-black shadow-md border-2 border-amber-300 group-hover:scale-105 transition-transform">
              A
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-2xl md:text-3xl font-black tracking-tight text-foreground leading-none group-hover:text-red-600 transition-colors">
                Adams Store
              </span>
              <span className="text-[10px] tracking-widest uppercase font-extrabold text-red-700 mt-0.5">
                Rangeway, Geraldton • Takeaway & Essentials
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-bold text-foreground/80 hover:text-red-600 transition-colors py-1 relative group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-red-600 rounded-full transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Header Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={STORE_CONFIG.phoneTel}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-black rounded-full border-2 border-red-600 bg-red-50 hover:bg-red-100 text-red-700 transition-colors shadow-xs"
            >
              <Phone className="w-4 h-4 text-red-600 fill-red-600" />
              <span>{STORE_CONFIG.phone}</span>
            </a>

            <a
              href="#how-to-order"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-black rounded-full bg-red-600 text-white shadow-md hover:bg-red-700 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Order Pickup</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-2xl border-2 border-border bg-card text-foreground hover:bg-muted"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6 text-red-600" /> : <MenuIcon className="w-6 h-6 text-foreground" />}
          </button>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-b-2 border-border bg-card/98 backdrop-blur-xl px-6 py-6 mt-2 shadow-2xl animate-in slide-in-from-top-2">
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between pb-3 border-b border-border">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${status.badgeColor}`}>
                  <span className={`w-2 h-2 rounded-full ${status.isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-amber-600'}`} />
                  {status.statusText}
                </span>
                <span className="text-xs font-bold text-foreground flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  4.4★ (158 Reviews)
                </span>
              </div>

              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-extrabold text-foreground hover:text-red-600 py-1"
                >
                  {link.name}
                </a>
              ))}

              <div className="pt-3 border-t border-border flex flex-col gap-2.5">
                <a
                  href={STORE_CONFIG.phoneTel}
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl border-2 border-red-600 bg-red-50 text-sm font-black text-red-700 shadow-sm"
                >
                  <Phone className="w-4 h-4 text-red-600 fill-red-600" />
                  <span>Call {STORE_CONFIG.phone}</span>
                </a>

                <a
                  href="#menu"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-red-600 text-white text-sm font-black shadow-md"
                >
                  <Utensils className="w-4 h-4" />
                  <span>View Full Menu</span>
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
      <div className="sm:hidden fixed bottom-3 left-3 right-3 z-40 bg-white/95 backdrop-blur-md p-2 rounded-2xl border-2 border-amber-300 shadow-2xl flex items-center gap-2">
        <a
          href={STORE_CONFIG.phoneTel}
          className="flex-1 flex items-center justify-center gap-1.5 py-3 rounded-xl border-2 border-red-600 bg-red-50 text-xs font-black text-red-700 active:scale-95 transition-transform"
        >
          <Phone className="w-4 h-4 text-red-600 fill-red-600" />
          <span>Call Now</span>
        </a>
        <a
          href="#menu"
          className="flex-[1.4] flex items-center justify-center gap-2 py-3 rounded-xl bg-red-600 text-white text-xs font-black shadow-lg active:scale-95 transition-transform"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>See Food Menu</span>
        </a>
      </div>

      {/* Site Footer */}
      <footer className="bg-stone-900 text-amber-50 pt-16 pb-12 border-t-4 border-amber-400 relative overflow-hidden" data-webild-section="Footer" data-section="footer">
        <div className="w-container mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-stone-800">
            {/* Column 1: Brand Info & Logo */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-red-600 text-white flex items-center justify-center font-serif text-2xl font-black border-2 border-amber-400">
                  A
                </div>
                <span className="font-serif text-3xl font-black text-amber-400">
                  Adams Store
                </span>
              </div>
              <p className="text-xs text-stone-300 leading-relaxed font-medium">
                Rangeway’s favorite local spot for hot chips & gravy, bacon & egg rolls, juicy loaded burgers, barista coffee, cold drinks, and everyday convenience store essentials.
              </p>
              
              {/* Social & Review Icons */}
              <div className="flex items-center gap-3 pt-2">
                <a 
                  href={STORE_CONFIG.social.facebook} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-2xl bg-red-600 text-white hover:bg-amber-400 hover:text-stone-900 flex items-center justify-center transition-colors shadow-sm"
                  aria-label="Adams Store Geraldton on Facebook"
                >
                  <Facebook className="w-5 h-5 fill-current" />
                </a>
                <a 
                  href={STORE_CONFIG.social.googleReviews} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-2xl bg-stone-800 hover:bg-amber-400 hover:text-stone-900 text-amber-400 flex items-center justify-center transition-colors border border-stone-700"
                  aria-label="Adams Store Google Reviews"
                >
                  <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                </a>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="flex flex-col gap-3">
              <h4 className="font-serif text-lg font-black text-amber-400">Quick Links</h4>
              <ul className="flex flex-col gap-2 text-xs font-semibold text-stone-300">
                <li><a href="#menu" className="hover:text-amber-400 transition-colors">Full Food & Drinks Menu</a></li>
                <li><a href="#signatures" className="hover:text-amber-400 transition-colors">Fan Favourite Specials</a></li>
                <li><a href="#how-to-order" className="hover:text-amber-400 transition-colors">3-Step How To Order</a></li>
                <li><a href="#delivery" className="hover:text-amber-400 transition-colors">Doorstep Delivery Options</a></li>
                <li><a href="#reviews" className="hover:text-amber-400 transition-colors">Customer Reviews (4.4★)</a></li>
                <li><a href="#visit" className="hover:text-amber-400 transition-colors">3 Rifle Range Rd Location</a></li>
              </ul>
            </div>

            {/* Column 3: Contact Info */}
            <div className="flex flex-col gap-3">
              <h4 className="font-serif text-lg font-black text-amber-400">Contact & Address</h4>
              <div className="flex flex-col gap-2.5 text-xs text-stone-300 font-medium">
                <a 
                  href={STORE_CONFIG.googleMapsUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-start gap-2 hover:text-amber-400 transition-colors"
                >
                  <MapPin className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                  <span>{STORE_CONFIG.address}</span>
                </a>
                <a 
                  href={STORE_CONFIG.phoneTel} 
                  className="flex items-center gap-2 text-amber-400 font-black hover:underline"
                >
                  <Phone className="w-4 h-4 text-red-500 shrink-0 fill-red-500" />
                  <span>{STORE_CONFIG.phone}</span>
                </a>
                <div className="pt-2 text-[11px] text-stone-400">
                  <span className="font-bold text-stone-200">Payment:</span> Cash, EFTPOS, Tap & Pay accepted in store.
                </div>
              </div>
            </div>

            {/* Column 4: Hours & Live Status */}
            <div className="flex flex-col gap-3">
              <h4 className="font-serif text-lg font-black text-amber-400">Opening Hours</h4>
              <div className="flex flex-col gap-2 text-xs text-stone-300">
                <div className="flex items-center justify-between border-b border-stone-800 pb-1.5 font-medium">
                  <span>Monday – Saturday</span>
                  <span className="font-bold text-amber-400">6:00am – 6:00pm</span>
                </div>
                <div className="flex items-center justify-between border-b border-stone-800 pb-1.5 font-medium">
                  <span>Sunday</span>
                  <span className="font-bold text-amber-400">7:00am – 4:00pm</span>
                </div>
                <div className="pt-2">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold border ${status.badgeColor}`}>
                    <span className={`w-2 h-2 rounded-full ${status.isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
                    {status.statusText}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-stone-400">
            <p>© 2026 Adams Store. All rights reserved.</p>

            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-stone-800 hover:bg-stone-700 text-amber-300 transition-colors font-bold border border-stone-700"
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
