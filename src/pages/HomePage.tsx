import { useState } from "react";
import { 
  STORE_CONFIG, 
  MENU_CATEGORIES, 
  MENU_TAG_FILTERS, 
  MENU_ITEMS, 
  REVIEWS_NOTE,
  getLiveStatus
} from "@/config/storeData";
import { 
  Star, 
  Phone, 
  MapPin, 
  Clock, 
  ShoppingBag, 
  Sparkles, 
  Utensils, 
  ExternalLink,
  Filter,
  Search,
  Facebook,
  Navigation,
  Flame,
  Coffee,
  AlertCircle,
  Truck,
  MessageSquare
} from "lucide-react";

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedTag, setSelectedTag] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const status = getLiveStatus();

  // Filter menu items
  const filteredMenuItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesTag = selectedTag === 'ALL' || item.tags.includes(selectedTag);
    const matchesSearch = searchQuery === '' || 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesTag && matchesSearch;
  });

  const signatureDishes = MENU_ITEMS.filter(item => item.popular);

  return (
    <div className="w-full bg-background text-foreground overflow-x-hidden font-sans">
      {/* HERO SECTION */}
      <section 
        id="home" 
        data-section="hero" 
        data-webild-section="Hero"
        className="relative pt-8 pb-16 md:pt-12 md:pb-20 bg-gradient-to-b from-amber-200/50 via-background to-background"
      >
        <div className="w-container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              {/* Trust Badges & Live Status */}
              <div className="flex flex-wrap items-center gap-2.5">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold border shadow-xs ${status.badgeColor}`}>
                  <span className={`w-2 h-2 rounded-full ${status.isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-amber-600'}`} />
                  {status.statusText}
                </span>

                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-white border-2 border-amber-300 text-stone-900 shadow-xs">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                  <span>4.4★</span>
                  <span className="text-stone-600 font-bold">(158 Google Reviews)</span>
                </span>

                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-extrabold bg-red-600 text-white shadow-xs">
                  <Sparkles className="w-3.5 h-3.5" />
                  Rangeway, Geraldton
                </span>
              </div>

              {/* Main Headline */}
              <div className="space-y-3">
                <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-black tracking-tight text-foreground leading-[1.05]">
                  Rangeway’s Home of <span className="text-red-600 underline decoration-amber-400 decoration-wavy decoration-2">Hot Chips,</span> Loaded Burgers & Fresh Coffee.
                </h1>
                <p className="text-base sm:text-lg md:text-xl text-stone-700 font-semibold max-w-xl leading-relaxed">
                  {STORE_CONFIG.subheadline}
                </p>
              </div>

              {/* Call to Actions */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <a
                  href={STORE_CONFIG.phoneTel}
                  className="px-8 py-4 rounded-full bg-red-600 hover:bg-red-700 text-white font-black text-base flex items-center justify-center gap-2.5 shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-95 transition-all border-2 border-red-700"
                >
                  <Phone className="w-5 h-5 fill-white" />
                  <span>Call & Order: {STORE_CONFIG.phone}</span>
                </a>

                <a
                  href="#menu"
                  className="px-8 py-4 rounded-full bg-amber-400 hover:bg-amber-500 text-stone-900 font-black text-base flex items-center justify-center gap-2 border-2 border-amber-500 shadow-md hover:scale-[1.02] active:scale-95 transition-all"
                >
                  <Utensils className="w-5 h-5" />
                  <span>Explore Food Menu</span>
                </a>
              </div>

              {/* Quick Highlight Feature Pills */}
              <div className="pt-4 border-t-2 border-amber-200/80 grid grid-cols-3 gap-3 text-xs sm:text-sm font-extrabold">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center shrink-0 border border-red-200">
                    <Flame className="w-5 h-5" />
                  </div>
                  <span className="text-stone-900">Hot Takeaway</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 border border-amber-300">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <span className="text-stone-900">Convenience</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center shrink-0 border border-red-200">
                    <Coffee className="w-5 h-5" />
                  </div>
                  <span className="text-stone-900">Barista Coffee</span>
                </div>
              </div>
            </div>

            {/* Right Hero Image Mosaic */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Main Featured Photo */}
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-amber-400 bg-card group">
                  <img
                    src="https://img.b2bpic.net/free-photo/burger-with-french-fries-table_140725-688.jpg"
                    alt="burger with french fries on the table"
                    className="w-full h-[320px] sm:h-[400px] object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  
                  {/* Floating Photo Overlay Badge */}
                  <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-2xl border-2 border-amber-400 shadow-xl flex items-center justify-between">
                    <div>
                      <span className="text-[11px] font-black tracking-wider uppercase text-red-600 flex items-center gap-1">
                        <Flame className="w-3.5 h-3.5" /> Geraldton Favorite
                      </span>
                      <h3 className="font-serif text-xl font-black text-stone-900">Hot Chips & Gravy</h3>
                    </div>
                    <span className="font-black text-red-600 text-lg bg-red-50 px-3 py-1 rounded-xl border border-red-200">$6.50</span>
                  </div>
                </div>

                {/* Secondary Inset Photo */}
                <div className="hidden sm:block absolute -bottom-6 -left-6 w-52 rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-card transform -rotate-3 hover:rotate-0 transition-transform">
                  <img
                    src="https://img.b2bpic.net/free-photo/tasty-healthy-oatmeal-porridge-with-fruit-berry-flax-seeds-healthy-breakfast-fitness-food-proper-nutrition_2829-4867.jpg"
                    alt="bacon and egg breakfast roll on toasted brioche bun"
                    className="w-full h-36 object-cover"
                  />
                  <div className="p-2.5 text-center bg-amber-400">
                    <span className="text-xs font-black text-stone-900">Bacon & Egg Roll • $11.50</span>
                  </div>
                </div>

                {/* Secondary Burger Photo */}
                <div className="hidden sm:block absolute -top-6 -right-6 w-44 rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-card transform rotate-3 hover:rotate-0 transition-transform">
                  <img
                    src="https://img.b2bpic.net/free-photo/delicious-hamburger-fries_23-2148575445.jpg"
                    alt="Delicious hamburger and fries"
                    className="w-full h-32 object-cover"
                  />
                  <div className="p-2 text-center bg-red-600">
                    <span className="text-xs font-black text-white">Adams Works Burger</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* QUICK INFO STRIP SECTION */}
      <section 
        id="info" 
        data-section="quick-info" 
        data-webild-section="QuickInfo"
        className="py-6 bg-amber-400 text-stone-900 border-y-4 border-amber-500 shadow-inner"
      >
        <div className="w-container mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Box 1 */}
            <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/80 border-2 border-stone-900/10 shadow-xs">
              <div className="p-2.5 rounded-xl bg-red-600 text-white shrink-0 shadow-sm">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif text-base font-black text-stone-900">3 Rifle Range Rd</h4>
                <p className="text-xs font-semibold text-stone-700">{STORE_CONFIG.address}</p>
                <a href={STORE_CONFIG.googleMapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="text-[11px] font-black text-red-700 underline mt-1 inline-block">
                  Get Directions →
                </a>
              </div>
            </div>

            {/* Box 2 */}
            <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/80 border-2 border-stone-900/10 shadow-xs">
              <div className="p-2.5 rounded-xl bg-red-600 text-white shrink-0 shadow-sm">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif text-base font-black text-stone-900">Store Hours</h4>
                <p className="text-xs font-bold text-stone-800">{STORE_CONFIG.hours.weekday}</p>
                <p className="text-xs font-bold text-stone-800">{STORE_CONFIG.hours.sunday}</p>
              </div>
            </div>

            {/* Box 3 */}
            <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/80 border-2 border-stone-900/10 shadow-xs">
              <div className="p-2.5 rounded-xl bg-red-600 text-white shrink-0 shadow-sm">
                <Phone className="w-5 h-5 fill-white" />
              </div>
              <div>
                <h4 className="font-serif text-base font-black text-stone-900">Tap-To-Call</h4>
                <a href={STORE_CONFIG.phoneTel} className="text-xs font-black text-red-700 hover:underline block">
                  {STORE_CONFIG.phone}
                </a>
                <span className="text-[11px] font-semibold text-stone-700">Call ahead for quick hot pickup</span>
              </div>
            </div>

            {/* Box 4 */}
            <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/80 border-2 border-stone-900/10 shadow-xs">
              <div className="p-2.5 rounded-xl bg-red-600 text-white shrink-0 shadow-sm">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif text-base font-black text-stone-900">Super Value</h4>
                <p className="text-xs font-bold text-stone-800">{STORE_CONFIG.priceRange}</p>
                <span className="text-[11px] font-extrabold text-red-700">Fresh cooked hot & fast</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SIGNATURE FAN FAVOURITES SECTION */}
      <section 
        id="signatures" 
        data-section="signatures" 
        data-webild-section="SignatureDishes"
        className="py-16 md:py-24 bg-background"
      >
        <div className="w-container mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="px-4 py-1.5 rounded-full bg-red-100 text-red-700 text-xs font-black uppercase tracking-wider border border-red-200">
              🔥 Rangeway Community Faves
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-black text-foreground">
              Fan Favourite Takeaway
            </h2>
            <p className="text-sm sm:text-base font-semibold text-stone-600">
              Cooked hot to order with generous portions, seasoned hot chips, juicy local burgers, and rich hot gravy.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {signatureDishes.map((dish) => (
              <div 
                key={dish.id} 
                className="group rounded-3xl border-2 border-amber-300 bg-card overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col hover:-translate-y-1"
              >
                {/* Image Container */}
                <div className="relative h-56 overflow-hidden bg-muted">
                  <img 
                    src={dish.image} 
                    alt={dish.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 flex gap-1.5">
                    {dish.tags.map((tag) => (
                      <span key={tag} className="px-2.5 py-1 rounded-lg bg-stone-900/85 backdrop-blur-md text-amber-400 text-[10px] font-black uppercase">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="absolute bottom-3 left-3">
                    <span className="px-3.5 py-1.5 rounded-full bg-red-600 text-white text-sm font-black shadow-lg border border-red-700">
                      {dish.price}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <h3 className="font-serif text-xl font-black text-stone-900 group-hover:text-red-600 transition-colors">
                      {dish.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-600 font-medium leading-relaxed">
                      {dish.description}
                    </p>
                  </div>

                  <a 
                    href={STORE_CONFIG.phoneTel} 
                    className="w-full py-3 rounded-2xl bg-amber-400 hover:bg-amber-500 text-stone-900 text-xs font-black flex items-center justify-center gap-2 transition-all border border-amber-500 shadow-xs"
                  >
                    <Phone className="w-4 h-4 fill-stone-900" />
                    <span>Call To Order ({dish.price})</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3-STEP "HOW TO ORDER" SECTION WITH EDITABLE WAIT-TIME NOTICE */}
      <section 
        id="how-to-order" 
        data-section="how-to-order" 
        data-webild-section="HowToOrder"
        className="py-16 md:py-24 bg-gradient-to-br from-red-600 to-red-800 text-white relative overflow-hidden"
      >
        <div className="w-container mx-auto space-y-10 relative z-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="px-4 py-1 rounded-full bg-amber-400 text-stone-900 text-xs font-black uppercase tracking-wider">
              Easy & Fast Pickup
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-black text-white">
              3 Easy Steps to Order
            </h2>
            <p className="text-sm sm:text-base font-semibold text-red-100">
              Whether you're calling ahead on your lunch break or walking right in, getting your hot takeaway is quick and seamless.
            </p>
          </div>

          {/* EDITABLE WAIT TIME NOTICE BANNER */}
          <div className="max-w-3xl mx-auto bg-amber-400 text-stone-900 p-4 sm:p-5 rounded-3xl border-4 border-amber-300 shadow-2xl flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
            <div className="w-12 h-12 rounded-2xl bg-red-600 text-white flex items-center justify-center shrink-0 shadow-md">
              <AlertCircle className="w-7 h-7" />
            </div>
            <div className="flex-1 space-y-0.5">
              <span className="text-[11px] font-black uppercase tracking-widest text-red-700 block">Live Kitchen Notice</span>
              <p className="text-sm sm:text-base font-black text-stone-900 leading-snug">
                {STORE_CONFIG.waitTimeNotice}
              </p>
            </div>
            <a 
              href={STORE_CONFIG.phoneTel} 
              className="px-5 py-2.5 rounded-2xl bg-stone-900 text-amber-300 font-black text-xs hover:bg-stone-800 transition-colors shrink-0 shadow-md flex items-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5 fill-amber-300" />
              <span>Call Now</span>
            </a>
          </div>

          {/* 3 Step Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto pt-4">
            {/* Step 1 */}
            <div className="p-6 rounded-3xl bg-white/10 backdrop-blur-md border-2 border-white/20 space-y-4 text-center flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-amber-400 text-stone-900 font-serif text-2xl font-black mx-auto flex items-center justify-center shadow-md">
                  1
                </div>
                <h3 className="font-serif text-xl font-black text-amber-300">Browse Our Menu</h3>
                <p className="text-xs text-red-100 font-medium leading-relaxed">
                  Choose from our loaded burgers, crispy hot chips with gravy, bacon & egg rolls, hot pies, cold drinks or convenience snacks.
                </p>
              </div>
              <a 
                href="#menu" 
                className="w-full py-2.5 rounded-xl bg-white text-stone-900 font-black text-xs shadow-md hover:bg-amber-100 transition-all inline-block"
              >
                View Full Menu
              </a>
            </div>

            {/* Step 2 */}
            <div className="p-6 rounded-3xl bg-white/10 backdrop-blur-md border-2 border-white/20 space-y-4 text-center flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-amber-400 text-stone-900 font-serif text-2xl font-black mx-auto flex items-center justify-center shadow-md">
                  2
                </div>
                <h3 className="font-serif text-xl font-black text-amber-300">Call Ahead or Walk In</h3>
                <p className="text-xs text-red-100 font-medium leading-relaxed">
                  Tap to call <strong className="text-white">{STORE_CONFIG.phone}</strong> to place your order so it's sizzling hot when you arrive, or visit us in store!
                </p>
              </div>
              <a 
                href={STORE_CONFIG.phoneTel} 
                className="w-full py-2.5 rounded-xl bg-amber-400 text-stone-900 font-black text-xs shadow-md hover:bg-amber-300 transition-all inline-flex items-center justify-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5 fill-stone-900" />
                <span>Tap to Call Store</span>
              </a>
            </div>

            {/* Step 3 */}
            <div className="p-6 rounded-3xl bg-white/10 backdrop-blur-md border-2 border-white/20 space-y-4 text-center flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-amber-400 text-stone-900 font-serif text-2xl font-black mx-auto flex items-center justify-center shadow-md">
                  3
                </div>
                <h3 className="font-serif text-xl font-black text-amber-300">Pick Up & Enjoy</h3>
                <p className="text-xs text-red-100 font-medium leading-relaxed">
                  Swing by 3 Rifle Range Rd, Rangeway. Cash or card accepted. Grab your piping hot meal with zero waiting around!
                </p>
              </div>
              <a 
                href={STORE_CONFIG.googleMapsDirectionsUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-full py-2.5 rounded-xl bg-white text-stone-900 font-black text-xs shadow-md hover:bg-amber-100 transition-all inline-flex items-center justify-center gap-1.5"
              >
                <Navigation className="w-3.5 h-3.5 text-red-600" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* DELIVERY SECTION */}
      <section 
        id="delivery" 
        data-section="delivery" 
        data-webild-section="Delivery"
        className="py-16 md:py-20 bg-amber-100/80 border-y-2 border-amber-300"
      >
        <div className="w-container mx-auto">
          <div className="max-w-4xl mx-auto p-8 sm:p-10 rounded-3xl bg-white border-4 border-amber-400 shadow-xl text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-100 text-red-700 text-xs font-black uppercase tracking-wider border border-red-200">
              <Truck className="w-4 h-4 text-red-600" />
              <span>Doorstep Delivery Available</span>
            </div>

            <div className="space-y-3 max-w-2xl mx-auto">
              <h2 className="font-serif text-3xl sm:text-4xl font-black text-stone-900">
                Order Delivery Right to Your Door
              </h2>
              <p className="text-sm sm:text-base font-semibold text-stone-600 leading-relaxed">
                {STORE_CONFIG.delivery.description}
              </p>
            </div>

            {/* Delivery Platform Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <a 
                href={STORE_CONFIG.delivery.uberEats} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-black hover:bg-stone-800 text-white font-black text-sm flex items-center justify-center gap-2.5 shadow-lg transition-all hover:scale-[1.02]"
              >
                <Truck className="w-4 h-4 text-emerald-400" />
                <span>Order on Uber Eats</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-70" />
              </a>

              <a 
                href={STORE_CONFIG.delivery.doorDash} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-black text-sm flex items-center justify-center gap-2.5 shadow-lg transition-all hover:scale-[1.02]"
              >
                <Truck className="w-4 h-4 text-white" />
                <span>Order on DoorDash</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-70" />
              </a>

              <a 
                href={STORE_CONFIG.phoneTel} 
                className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-500 text-stone-900 font-black text-sm flex items-center justify-center gap-2.5 border-2 border-amber-500 shadow-md transition-all hover:scale-[1.02]"
              >
                <Phone className="w-4 h-4 fill-stone-900" />
                <span>Call Store for Pickup</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FULL TABBED MENU SECTION */}
      <section 
        id="menu" 
        data-section="full-menu" 
        data-webild-section="FullMenu"
        className="py-16 md:py-24 bg-amber-50/50 border-t-2 border-amber-200"
      >
        <div className="w-container mx-auto space-y-10">
          {/* Menu Section Header */}
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="px-4 py-1.5 rounded-full bg-amber-400 text-stone-900 text-xs font-black uppercase tracking-wider">
              Scannable Food & Drinks Menu
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-black text-foreground">
              Hot Takeaway & Store Menu
            </h2>
            <p className="text-sm sm:text-base font-semibold text-stone-600">
              Filter by category, search your favorite bite, or browse our daily convenience selection.
            </p>
          </div>

          {/* Search & Tag Filter Controls */}
          <div className="space-y-6">
            {/* Category Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none justify-start md:justify-center">
              {MENU_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-black whitespace-nowrap transition-all border-2 ${
                    selectedCategory === cat.id
                      ? "bg-red-600 text-white border-red-700 shadow-md"
                      : "bg-white text-stone-800 border-amber-300 hover:bg-amber-100"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Filter Bar: Tags + Search */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-3xl bg-white border-2 border-amber-300 shadow-xs">
              {/* Tag Filters */}
              <div className="flex items-center gap-2 flex-wrap w-full sm:w-auto">
                <span className="text-xs font-black text-stone-700 flex items-center gap-1 mr-1">
                  <Filter className="w-3.5 h-3.5 text-red-600" />
                  Filter:
                </span>
                {MENU_TAG_FILTERS.map((tag) => (
                  <button
                    key={tag.id}
                    onClick={() => setSelectedTag(tag.id)}
                    className={`px-3 py-1 rounded-xl text-xs font-black transition-colors ${
                      selectedTag === tag.id
                        ? "bg-amber-400 text-stone-900 shadow-xs"
                        : "bg-stone-100 text-stone-600 hover:text-stone-900 hover:bg-amber-100"
                    }`}
                  >
                    {tag.label}
                  </button>
                ))}
              </div>

              {/* Search Bar */}
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search item e.g. chips, burger..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-2xl border-2 border-amber-300 bg-amber-50/50 text-xs text-stone-900 font-bold focus:outline-none focus:ring-2 focus:ring-red-600 focus:bg-white"
                />
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery('')} 
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-black text-stone-400 hover:text-stone-800"
                  >
                    ×
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Menu Items List / Grid */}
          {filteredMenuItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredMenuItems.map((item) => (
                <div 
                  key={item.id} 
                  className="p-5 rounded-3xl border-2 border-amber-300 bg-white hover:border-red-500 transition-all flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between shadow-xs group"
                >
                  <div className="flex items-start sm:items-center gap-4 flex-1">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-20 h-20 rounded-2xl object-cover shrink-0 bg-stone-100 border-2 border-amber-200 group-hover:scale-105 transition-transform"
                    />
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-serif text-lg font-black text-stone-900">
                          {item.name}
                        </h3>
                        <div className="flex gap-1">
                          {item.tags.map(tag => (
                            <span key={tag} className="px-2 py-0.5 rounded-md bg-amber-100 text-stone-900 text-[10px] font-black">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-stone-600 font-medium leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-amber-200">
                    <span className="font-black text-red-600 text-base sm:text-lg">
                      {item.price}
                    </span>
                    <a 
                      href={STORE_CONFIG.phoneTel}
                      className="px-3.5 py-1.5 rounded-xl bg-red-600 text-white hover:bg-red-700 text-xs font-black transition-colors inline-flex items-center gap-1 shadow-xs"
                    >
                      <Phone className="w-3 h-3 fill-white" />
                      <span>Order</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center rounded-3xl border-2 border-dashed border-amber-300 bg-white space-y-3">
              <p className="text-base font-bold text-stone-800">No items match your selected category or filter.</p>
              <button 
                onClick={() => { setSelectedCategory('all'); setSelectedTag('ALL'); setSearchQuery(''); }} 
                className="px-5 py-2.5 rounded-full bg-red-600 text-white text-xs font-black shadow-md"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* REVIEWS SECTION WITH RATING BADGE & TESTIMONIAL PLACEHOLDER */}
      <section 
        id="reviews" 
        data-section="reviews" 
        data-webild-section="Reviews"
        className="py-16 md:py-24 bg-background"
      >
        <div className="w-container mx-auto space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            {/* Rating Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400 text-stone-900 text-xs font-black shadow-xs">
              <Star className="w-4 h-4 text-stone-900 fill-stone-900" />
              <span>4.4 Stars • 158 Google Reviews</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-black text-foreground">
              Loved by Geraldton & Rangeway Locals
            </h2>
            <p className="text-sm sm:text-base font-semibold text-stone-600">
              We take pride in serving hot, delicious takeaway with fast, friendly service. Check out our real customer feedback on Google!
            </p>
          </div>

          {/* Testimonial Placeholder Area */}
          <div className="max-w-3xl mx-auto p-8 rounded-3xl border-2 border-dashed border-amber-400 bg-amber-50/60 text-center space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-400 text-stone-900 flex items-center justify-center mx-auto shadow-sm">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div className="space-y-1.5">
              <h3 className="font-serif text-xl font-black text-stone-900">
                Customer Testimonials Area
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 font-medium leading-relaxed max-w-lg mx-auto">
                {REVIEWS_NOTE}
              </p>
            </div>

            <div className="pt-2">
              <a 
                href={STORE_CONFIG.social.googleReviews} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-red-600 hover:bg-red-700 text-white text-xs font-black shadow-md transition-all hover:scale-[1.02]"
              >
                <Star className="w-4 h-4 fill-amber-300 text-amber-300" />
                <span>Read our reviews on Google (158 Reviews)</span>
                <ExternalLink className="w-3.5 h-3.5 text-white/80" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* VISIT US & LOCATION SECTION */}
      <section 
        id="visit" 
        data-section="visit" 
        data-webild-section="Visit"
        className="py-16 md:py-24 bg-amber-100/60 border-t-2 border-amber-300"
      >
        <div className="w-container mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="px-4 py-1.5 rounded-full bg-red-600 text-white text-xs font-black uppercase tracking-wider">
              Location & Hours
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-black text-foreground">
              Visit Us in Rangeway
            </h2>
            <p className="text-sm sm:text-base font-semibold text-stone-600">
              Conveniently located at 3 Rifle Range Rd. Drop in for takeaway, pick up essentials, or call ahead!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Box: Details, Hours & Phone */}
            <div className="lg:col-span-5 p-8 rounded-3xl border-4 border-amber-400 bg-white shadow-xl flex flex-col justify-between space-y-6">
              <div className="space-y-6">
                {/* Address & Phone */}
                <div className="space-y-4">
                  <div className="flex items-start gap-3.5">
                    <div className="p-3 rounded-2xl bg-red-100 text-red-600 shrink-0 mt-0.5 border border-red-200">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-black text-stone-900">Address</h3>
                      <p className="text-xs sm:text-sm text-stone-700 font-semibold leading-relaxed">
                        {STORE_CONFIG.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="p-3 rounded-2xl bg-red-100 text-red-600 shrink-0 mt-0.5 border border-red-200">
                      <Phone className="w-5 h-5 fill-red-600" />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-black text-stone-900">Phone Order Line</h3>
                      <a href={STORE_CONFIG.phoneTel} className="text-sm font-black text-red-600 hover:underline">
                        {STORE_CONFIG.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="p-3 rounded-2xl bg-amber-100 text-amber-800 shrink-0 mt-0.5 border border-amber-300">
                      <Facebook className="w-5 h-5 fill-amber-800" />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-black text-stone-900">Facebook Page</h3>
                      <a href={STORE_CONFIG.social.facebook} target="_blank" rel="noopener noreferrer" className="text-xs font-extrabold text-stone-800 hover:text-red-600 underline">
                        Adams Store Geraldton Facebook →
                      </a>
                    </div>
                  </div>
                </div>

                {/* Hours Table */}
                <div className="space-y-2 pt-2 border-t-2 border-amber-200">
                  <h4 className="text-xs font-black uppercase tracking-wider text-stone-500">Opening Hours Schedule</h4>
                  <div className="divide-y divide-amber-200 text-xs sm:text-sm">
                    {STORE_CONFIG.hours.schedule.map((sch) => (
                      <div key={sch.day} className="py-2 flex items-center justify-between">
                        <span className="font-bold text-stone-900">{sch.day}</span>
                        <span className="font-black text-red-600">{sch.display}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Live Status & Get Directions Button */}
              <div className="pt-4 border-t-2 border-amber-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black border ${status.badgeColor}`}>
                    <span className={`w-2 h-2 rounded-full ${status.isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-amber-600'}`} />
                    {status.statusText}
                  </span>
                  <span className="text-xs font-black text-stone-800">{STORE_CONFIG.priceRange}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  <a 
                    href={STORE_CONFIG.googleMapsDirectionsUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="w-full py-3 rounded-2xl bg-red-600 text-white text-xs font-black shadow-md hover:bg-red-700 transition-all flex items-center justify-center gap-2"
                  >
                    <Navigation className="w-4 h-4" />
                    <span>Get Directions</span>
                  </a>

                  <a 
                    href={STORE_CONFIG.phoneTel} 
                    className="w-full py-3 rounded-2xl border-2 border-amber-400 bg-amber-100 hover:bg-amber-200 text-stone-900 text-xs font-black transition-all flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4 fill-stone-900" />
                    <span>Call Store</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Box: Embedded Google Map */}
            <div className="lg:col-span-7 rounded-3xl overflow-hidden border-4 border-amber-400 bg-white shadow-xl relative min-h-[380px] lg:min-h-[100%]">
              <iframe
                title="Adams Store Geraldton Location Map"
                src={STORE_CONFIG.googleMapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "380px" }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[380px] rounded-3xl"
              />
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
