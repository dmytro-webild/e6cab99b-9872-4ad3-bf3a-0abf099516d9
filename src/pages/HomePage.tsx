import { useState } from "react";
import { 
  CAFE_CONFIG, 
  MENU_CATEGORIES, 
  DIETARY_FILTERS, 
  MENU_ITEMS, 
  REVIEWS, 
  GALLERY_ITEMS,
  getLiveStatus
} from "@/config/cafeData";
import { 
  Star, 
  Phone, 
  MapPin, 
  Clock, 
  ShoppingBag, 
  Sparkles, 
  Utensils, 
  Truck, 
  Coffee, 
  Check, 
  ExternalLink,
  ChevronRight,
  Filter,
  Search,
  Instagram,
  Heart,
  MessageCircle,
  Navigation
} from "lucide-react";

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedDietary, setSelectedDietary] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const status = getLiveStatus();

  // Filter menu items
  const filteredMenuItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesDietary = selectedDietary === 'ALL' || item.dietary.includes(selectedDietary as 'VG' | 'V' | 'GF');
    const matchesSearch = searchQuery === '' || 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesDietary && matchesSearch;
  });

  const signatureDishes = MENU_ITEMS.filter(item => item.popular);

  return (
    <div className="w-full bg-background text-foreground overflow-x-hidden">
      {/* HERO SECTION */}
      <section 
        id="home" 
        data-section="hero" 
        data-webild-section="Hero"
        className="relative pt-8 pb-16 md:pt-14 md:pb-24 bg-gradient-to-b from-muted/60 via-background to-background"
      >
        <div className="w-container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              {/* Trust Badges & Live Status */}
              <div className="flex flex-wrap items-center gap-2.5">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${status.badgeColor}`}>
                  <span className={`w-2 h-2 rounded-full ${status.isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
                  {status.statusText}
                </span>

                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-card border border-border text-foreground shadow-xs">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  <span className="font-bold">4.5★</span>
                  <span className="text-muted-foreground">(246 Google Reviews)</span>
                </span>

                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
                  <Sparkles className="w-3.5 h-3.5" />
                  Geraldton, WA
                </span>
              </div>

              {/* Main Headline */}
              <div className="space-y-3">
                <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-normal tracking-tight text-foreground leading-[1.08]">
                  Fuel Your <span className="text-primary italic font-serif">Flow.</span>
                </h1>
                <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-xl font-normal leading-relaxed">
                  {CAFE_CONFIG.subheadline}
                </p>
              </div>

              {/* Call to Actions */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <a
                  href="#menu"
                  className="px-7 py-3.5 rounded-full bg-primary text-primary-foreground font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg hover:shadow-xl hover:opacity-95 transition-all transform active:scale-95"
                >
                  <Utensils className="w-4 h-4" />
                  <span>View Full Menu</span>
                </a>

                <a
                  href="#order"
                  className="px-7 py-3.5 rounded-full bg-secondary text-secondary-foreground font-bold text-sm sm:text-base flex items-center justify-center gap-2 border border-secondary/20 shadow-sm hover:bg-secondary/90 transition-all transform active:scale-95"
                >
                  <ShoppingBag className="w-4 h-4 text-primary" />
                  <span>Order Takeaway</span>
                </a>
              </div>

              {/* Quick Highlight Feature Pills */}
              <div className="pt-4 border-t border-border/70 grid grid-cols-3 gap-3 text-xs sm:text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Utensils className="w-4 h-4" />
                  </div>
                  <span className="font-medium text-foreground">Dine-In</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <ShoppingBag className="w-4 h-4" />
                  </div>
                  <span className="font-medium text-foreground">Takeaway</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Truck className="w-4 h-4" />
                  </div>
                  <span className="font-medium text-foreground">Delivery</span>
                </div>
              </div>
            </div>

            {/* Right Hero Image Mosaic */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Main Featured Photo */}
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-card bg-card group">
                  <img
                    src="https://img.b2bpic.net/free-photo/tasty-healthy-oatmeal-porridge-with-fruit-berry-flax-seeds-healthy-breakfast-fitness-food-proper-nutrition_2829-4867.jpg"
                    alt="Tasty and healthy oatmeal porridge with fruit, berry and flax seeds. Healthy breakfast. Fitness food. Proper nutrition."
                    className="w-full h-[320px] sm:h-[400px] object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  
                  {/* Floating Photo Overlay Badge */}
                  <div className="absolute bottom-4 left-4 right-4 bg-card/90 backdrop-blur-md p-3.5 rounded-2xl border border-border shadow-lg flex items-center justify-between">
                    <div>
                      <span className="text-[11px] font-bold tracking-wider uppercase text-primary">Local Favorite</span>
                      <h3 className="font-serif text-lg font-bold text-foreground">Signature Açai Bowl</h3>
                    </div>
                    <span className="font-bold text-primary text-base">$18.50</span>
                  </div>
                </div>

                {/* Secondary Inset Photo */}
                <div className="hidden sm:block absolute -bottom-6 -left-6 w-48 rounded-2xl overflow-hidden shadow-xl border-4 border-card bg-card transform -rotate-3 hover:rotate-0 transition-transform">
                  <img
                    src="https://img.b2bpic.net/free-photo/salmon-dish-food-bread-delicious_1203-3926.jpg" alt="salmon dish food bread delicious"
                    alt="Brisket Benny's with poached eggs"
                    className="w-full h-36 object-cover"
                  />
                  <div className="p-2 text-center bg-card">
                    <span className="text-xs font-bold text-foreground">Brisket Benny's</span>
                  </div>
                </div>

                {/* Secondary Coffee Photo */}
                <div className="hidden sm:block absolute -top-6 -right-6 w-40 rounded-2xl overflow-hidden shadow-xl border-4 border-card bg-card transform rotate-3 hover:rotate-0 transition-transform">
                  <img
                    src="https://img.b2bpic.net/free-photo/top-view-tasty-cup-coffee_1203-1630.jpg"
                    alt="Top view of tasty cup of coffee"
                    className="w-full h-32 object-cover"
                  />
                  <div className="p-2 text-center bg-card">
                    <span className="text-xs font-bold text-foreground">Locally Roasted</span>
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
        className="py-8 bg-secondary text-secondary-foreground border-y border-secondary/20"
      >
        <div className="w-container mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Box 1 */}
            <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-secondary-foreground/5 border border-secondary-foreground/10">
              <div className="p-2.5 rounded-xl bg-primary text-primary-foreground shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif text-base font-bold text-secondary-foreground">Geraldton WA</h4>
                <p className="text-xs text-secondary-foreground/80">{CAFE_CONFIG.address}</p>
                <a href={CAFE_CONFIG.googleMapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="text-[11px] font-semibold text-primary underline mt-1 inline-block">
                  Get Directions →
                </a>
              </div>
            </div>

            {/* Box 2 */}
            <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-secondary-foreground/5 border border-secondary-foreground/10">
              <div className="p-2.5 rounded-xl bg-primary text-primary-foreground shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif text-base font-bold text-secondary-foreground">Hours</h4>
                <p className="text-xs text-secondary-foreground/80">{CAFE_CONFIG.hours.weekday}</p>
                <p className="text-xs text-secondary-foreground/80">{CAFE_CONFIG.hours.weekend}</p>
              </div>
            </div>

            {/* Box 3 */}
            <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-secondary-foreground/5 border border-secondary-foreground/10">
              <div className="p-2.5 rounded-xl bg-primary text-primary-foreground shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif text-base font-bold text-secondary-foreground">Call & Order</h4>
                <a href={CAFE_CONFIG.phoneTel} className="text-xs font-bold text-secondary-foreground hover:text-primary transition-colors block">
                  {CAFE_CONFIG.phone}
                </a>
                <span className="text-[11px] text-secondary-foreground/80">Fast phone takeaway pickup</span>
              </div>
            </div>

            {/* Box 4 */}
            <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-secondary-foreground/5 border border-secondary-foreground/10">
              <div className="p-2.5 rounded-xl bg-primary text-primary-foreground shrink-0">
                <Coffee className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif text-base font-bold text-secondary-foreground">Price & Vibe</h4>
                <p className="text-xs text-secondary-foreground/80">{CAFE_CONFIG.priceRange}</p>
                <span className="text-[11px] font-medium text-emerald-300">Vegan, V & GF options</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SIGNATURE DISHES SECTION */}
      <section 
        id="signature" 
        data-section="signature-dishes" 
        data-webild-section="SignatureDishes"
        className="py-16 md:py-24 bg-background"
      >
        <div className="w-container mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="px-3.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest">
              Most Loved
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
              Signature Creations
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              Handcrafted dishes made fresh daily using wholesome WA ingredients, slow-cooked brisket, and organic açai.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {signatureDishes.map((dish) => (
              <div 
                key={dish.id} 
                className="group rounded-2xl border border-border bg-card overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                {/* Image Container */}
                <div className="relative h-52 overflow-hidden bg-muted">
                  <img 
                    src={dish.image} 
                    alt={dish.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 flex gap-1">
                    {dish.dietary.map((tag) => (
                      <span key={tag} className="px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md text-white text-[10px] font-bold">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="absolute bottom-3 left-3">
                    <span className="px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-bold shadow-md">
                      {dish.price}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-1.5">
                    <h3 className="font-serif text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                      {dish.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                      {dish.description}
                    </p>
                  </div>

                  <a 
                    href="#order" 
                    className="w-full py-2.5 rounded-xl border border-border bg-muted hover:bg-primary hover:text-primary-foreground hover:border-primary text-xs font-bold text-foreground flex items-center justify-center gap-1.5 transition-all"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Order Dish</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FULL FILTERABLE MENU SECTION */}
      <section 
        id="menu" 
        data-section="full-menu" 
        data-webild-section="FullMenu"
        className="py-16 md:py-24 bg-muted/40 border-t border-border"
      >
        <div className="w-container mx-auto space-y-10">
          {/* Menu Section Header */}
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="px-3.5 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-bold uppercase tracking-widest">
              Taste The Quality
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
              Our Fresh Daily Menu
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              Filter by dietary preferences or search your favorite dishes. All meals prepared fresh to order.
            </p>
          </div>

          {/* Search & Dietary Filter Controls */}
          <div className="space-y-6">
            {/* Category Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none justify-start md:justify-center">
              {MENU_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                    selectedCategory === cat.id
                      ? "bg-primary text-primary-foreground shadow-md"
                      : "bg-card text-foreground border border-border hover:bg-muted"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Filter Bar: Dietary + Search */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-card border border-border shadow-xs">
              {/* Dietary Chips */}
              <div className="flex items-center gap-2 flex-wrap w-full sm:w-auto">
                <span className="text-xs font-bold text-muted-foreground flex items-center gap-1 mr-1">
                  <Filter className="w-3.5 h-3.5" />
                  Dietary:
                </span>
                {DIETARY_FILTERS.map((df) => (
                  <button
                    key={df.id}
                    onClick={() => setSelectedDietary(df.id)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                      selectedDietary === df.id
                        ? "bg-secondary text-secondary-foreground"
                        : "bg-muted text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {df.label}
                  </button>
                ))}
              </div>

              {/* Search Bar */}
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search dish or ingredient..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-1.5 rounded-xl border border-border bg-background text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery('')} 
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs font-bold text-muted-foreground hover:text-foreground"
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
                  className="p-5 rounded-2xl border border-border bg-card hover:border-primary/50 transition-all flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between shadow-xs group"
                >
                  <div className="flex items-start sm:items-center gap-4 flex-1">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-20 h-20 rounded-xl object-cover shrink-0 bg-muted border border-border group-hover:scale-105 transition-transform"
                    />
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-serif text-lg font-bold text-foreground">
                          {item.name}
                        </h3>
                        <div className="flex gap-1">
                          {item.dietary.map(tag => (
                            <span key={tag} className="px-1.5 py-0.5 rounded bg-primary/10 text-primary text-[10px] font-bold">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-border">
                    <span className="font-bold text-primary text-base sm:text-lg">
                      {item.price}
                    </span>
                    <a 
                      href="#order"
                      className="px-3 py-1.5 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground text-xs font-semibold transition-colors inline-flex items-center gap-1"
                    >
                      <span>Order</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center rounded-2xl border border-dashed border-border bg-card space-y-3">
              <p className="text-base font-semibold text-foreground">No dishes match your selected filters.</p>
              <button 
                onClick={() => { setSelectedCategory('all'); setSelectedDietary('ALL'); setSearchQuery(''); }} 
                className="px-4 py-2 rounded-full bg-primary text-primary-foreground text-xs font-bold"
              >
                Reset All Filters
              </button>
            </div>
          )}

          {/* Dietary Legend Note */}
          <div className="p-4 rounded-xl bg-card border border-border text-xs text-muted-foreground flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4 flex-wrap">
              <span className="font-bold text-foreground">Dietary Key:</span>
              <span className="flex items-center gap-1"><strong className="text-primary">VG</strong> = Vegan</span>
              <span className="flex items-center gap-1"><strong className="text-primary">V</strong> = Vegetarian</span>
              <span className="flex items-center gap-1"><strong className="text-primary">GF</strong> = Gluten-Free</span>
            </div>
            <span>Need allergy adjustments? Ask our friendly staff!</span>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section 
        id="about" 
        data-section="about" 
        data-webild-section="About"
        className="py-16 md:py-24 bg-background"
      >
        <div className="w-container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Image Showcase */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-card">
                <img 
                  src="https://img.b2bpic.net/free-photo/table-set-dinning-table_1339-3440.jpg" 
                  alt="table set on dinning table" 
                  className="w-full h-[380px] sm:h-[460px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                  <span className="text-xs font-bold uppercase tracking-widest text-primary-foreground">Geraldton's Coastal Home</span>
                  <p className="font-serif text-2xl font-bold">46 Gregory St, Geraldton WA</p>
                </div>
              </div>
            </div>

            {/* Right Story Content */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <span className="px-3.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest">
                  Our Philosophy
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-foreground leading-tight">
                  Nourishing Geraldton, One Bowl at a Time.
                </h2>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
                <p>
                  Flowvitality was created with a simple belief: healthy eating should be vibrant, hearty, and full of flavor. Nestled on Gregory Street in Geraldton, we bring together fresh local WA ingredients, artisanal specialty coffee, and good coastal energy.
                </p>
                <p>
                  Whether you're craving our famous slow-cooked Brisket Benny, an organic açai bowl packed with fresh fruit, or a creamy flat white before work, we’ve got something to fuel your day.
                </p>
              </div>

              {/* Highlights Checklist */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-foreground">
                  <div className="p-1 rounded-full bg-emerald-500/20 text-emerald-600">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>100% Organic Açai</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-foreground">
                  <div className="p-1 rounded-full bg-emerald-500/20 text-emerald-600">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>Locally Roasted Espresso</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-foreground">
                  <div className="p-1 rounded-full bg-emerald-500/20 text-emerald-600">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>Slow-Cooked Pulled Brisket</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-foreground">
                  <div className="p-1 rounded-full bg-emerald-500/20 text-emerald-600">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>Vegan & GF Options</span>
                </div>
              </div>

              <div className="pt-4">
                <a 
                  href="#visit" 
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-secondary text-secondary-foreground font-bold text-sm shadow-md hover:opacity-95 transition-all"
                >
                  <span>Visit Us Today</span>
                  <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* GALLERY / INSTAGRAM SECTION */}
      <section 
        id="gallery" 
        data-section="gallery" 
        data-webild-section="Gallery"
        className="py-16 md:py-24 bg-muted/30 border-t border-border"
      >
        <div className="w-container mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-pink-500/10 text-pink-700 text-xs font-bold uppercase tracking-widest">
              <Instagram className="w-3.5 h-3.5 text-pink-600" />
              <span>@flowvitality</span>
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
              Instagram Photo Grid
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              A peek into daily life at Flowvitality — fresh plates, coastal vibes, and artisanal brews.
            </p>
          </div>

          {/* Instagram Photo Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {GALLERY_ITEMS.map((item) => (
              <a 
                key={item.id}
                href={CAFE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square rounded-2xl overflow-hidden bg-muted border border-border shadow-xs hover:shadow-xl transition-all duration-300"
              >
                <img 
                  src={item.image} 
                  alt={item.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-3 flex flex-col justify-between text-white">
                  <div className="flex justify-end">
                    <span className="px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-md text-[9px] font-bold">
                      {item.tag}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <p className="text-[11px] font-medium line-clamp-2 leading-tight">
                      {item.caption}
                    </p>
                    <div className="flex items-center gap-3 pt-1 text-[11px] font-bold text-white/90">
                      <span className="flex items-center gap-1">
                        <Heart className="w-3 h-3 fill-pink-500 text-pink-500" />
                        {item.likes}
                      </span>
                      <span className="flex items-center gap-1">
                        <MessageCircle className="w-3 h-3" />
                        {item.comments}
                      </span>
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>

          {/* Instagram CTA Link */}
          <div className="text-center pt-2">
            <a 
              href={CAFE_CONFIG.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 text-white font-bold text-xs sm:text-sm shadow-md hover:opacity-95 transition-all transform active:scale-95"
            >
              <Instagram className="w-4 h-4" />
              <span>Follow {CAFE_CONFIG.social.instagramHandle} on Instagram</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* ORDER SECTION */}
      <section 
        id="order" 
        data-section="order" 
        data-webild-section="Order"
        className="py-16 md:py-24 bg-secondary text-secondary-foreground relative overflow-hidden"
      >
        <div className="w-container mx-auto space-y-12 relative z-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="px-3.5 py-1 rounded-full bg-primary/20 text-primary-foreground text-xs font-bold uppercase tracking-widest">
              Fast & Fresh
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-secondary-foreground">
              Order Takeaway or Delivery
            </h2>
            <p className="text-sm sm:text-base text-secondary-foreground/80">
              Skip the line! Order directly via phone for fast pickup, or get your food delivered straight to your door.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {/* Phone Order Card */}
            <div className="p-6 rounded-2xl bg-secondary-foreground/10 border border-secondary-foreground/15 space-y-4 text-center flex flex-col justify-between hover:scale-[1.02] transition-transform">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground mx-auto flex items-center justify-center">
                  <Phone className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl font-bold text-secondary-foreground">Phone Order & Pickup</h3>
                <p className="text-xs text-secondary-foreground/80">
                  Call our café team directly. Your meal will be hot and ready for quick pickup.
                </p>
              </div>

              <a 
                href={CAFE_CONFIG.phoneTel} 
                className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-bold text-sm shadow-md hover:opacity-95 transition-all inline-flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>Call {CAFE_CONFIG.phone}</span>
              </a>
            </div>

            {/* Uber Eats Card */}
            <div className="p-6 rounded-2xl bg-secondary-foreground/10 border border-secondary-foreground/15 space-y-4 text-center flex flex-col justify-between hover:scale-[1.02] transition-transform">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-600 text-white mx-auto flex items-center justify-center font-bold text-lg">
                  UE
                </div>
                <h3 className="font-serif text-xl font-bold text-secondary-foreground">Uber Eats Delivery</h3>
                <p className="text-xs text-secondary-foreground/80">
                  Enjoy Flowvitality at home or office with quick Uber Eats delivery across Geraldton.
                </p>
              </div>

              <a 
                href={CAFE_CONFIG.orderLinks.uberEats} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-full py-3 rounded-xl bg-emerald-600 text-white font-bold text-sm shadow-md hover:bg-emerald-700 transition-all inline-flex items-center justify-center gap-2"
              >
                <span>Order on Uber Eats</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            {/* DoorDash Card */}
            <div className="p-6 rounded-2xl bg-secondary-foreground/10 border border-secondary-foreground/15 space-y-4 text-center flex flex-col justify-between hover:scale-[1.02] transition-transform">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-full bg-red-600 text-white mx-auto flex items-center justify-center font-bold text-lg">
                  DD
                </div>
                <h3 className="font-serif text-xl font-bold text-secondary-foreground">DoorDash Delivery</h3>
                <p className="text-xs text-secondary-foreground/80">
                  DoorDash delivery available during café opening hours (6:30am–1:30pm).
                </p>
              </div>

              <a 
                href={CAFE_CONFIG.orderLinks.doorDash} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-full py-3 rounded-xl bg-red-600 text-white font-bold text-sm shadow-md hover:bg-red-700 transition-all inline-flex items-center justify-center gap-2"
              >
                <span>Order on DoorDash</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS SECTION */}
      <section 
        id="reviews" 
        data-section="reviews" 
        data-webild-section="Reviews"
        className="py-16 md:py-24 bg-background"
      >
        <div className="w-container mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 text-amber-700 text-xs font-bold">
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
              <span>4.5 Stars • 246 Google Reviews</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
              Loved by Geraldton Locals
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              Here is what our lovely community has to say about our food, coffee, and service.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {REVIEWS.map((rev) => (
              <div 
                key={rev.id} 
                className="p-6 rounded-2xl border border-border bg-card shadow-xs flex flex-col justify-between gap-4 hover:shadow-md transition-shadow"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex text-amber-500">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-500" />
                      ))}
                    </div>
                    <span className="text-[11px] text-muted-foreground">{rev.date}</span>
                  </div>

                  <p className="text-xs sm:text-sm text-foreground leading-relaxed font-normal">
                    "{rev.comment}"
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-3 border-t border-border">
                  <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs shrink-0">
                    {rev.avatarText}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-foreground">{rev.author}</h4>
                    <span className="text-[10px] text-muted-foreground">Verified Google Review</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Google Reviews Link */}
          <div className="text-center pt-2">
            <a 
              href={CAFE_CONFIG.social.googleReviews} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-card border border-border hover:bg-muted text-foreground text-xs font-bold shadow-xs transition-all"
            >
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
              <span>See all reviews on Google</span>
              <ExternalLink className="w-3.5 h-3.5 text-muted-foreground" />
            </a>
          </div>
        </div>
      </section>

      {/* VISIT US SECTION */}
      <section 
        id="visit" 
        data-section="visit" 
        data-webild-section="Visit"
        className="py-16 md:py-24 bg-muted/30 border-t border-border"
      >
        <div className="w-container mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="px-3.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest">
              Visit Us
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
              Come Say Hello in Geraldton
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              Located at 46 Gregory Street. Drop by for dine-in, fast takeaway, or call ahead to order.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Box: Details, Hours & Phone */}
            <div className="lg:col-span-5 p-8 rounded-3xl border border-border bg-card shadow-lg flex flex-col justify-between space-y-6">
              <div className="space-y-6">
                {/* Address & Phone */}
                <div className="space-y-4">
                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 rounded-2xl bg-primary/10 text-primary shrink-0 mt-0.5">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-bold text-foreground">Address</h3>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                        {CAFE_CONFIG.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 rounded-2xl bg-primary/10 text-primary shrink-0 mt-0.5">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-bold text-foreground">Phone</h3>
                      <a href={CAFE_CONFIG.phoneTel} className="text-xs sm:text-sm font-bold text-primary hover:underline">
                        {CAFE_CONFIG.phone}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Hours Table */}
                <div className="space-y-2 pt-2 border-t border-border">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Opening Hours</h4>
                  <div className="divide-y divide-border text-xs sm:text-sm">
                    {CAFE_CONFIG.hours.schedule.map((sch) => (
                      <div key={sch.day} className="py-2 flex items-center justify-between">
                        <span className="font-semibold text-foreground">{sch.day}</span>
                        <span className="font-medium text-muted-foreground">{sch.display}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Live Status & Get Directions Button */}
              <div className="pt-4 border-t border-border space-y-3">
                <div className="flex items-center justify-between">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${status.badgeColor}`}>
                    <span className={`w-2 h-2 rounded-full ${status.isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
                    {status.statusText}
                  </span>
                  <span className="text-xs font-bold text-muted-foreground">{CAFE_CONFIG.priceRange}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  <a 
                    href={CAFE_CONFIG.googleMapsDirectionsUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="w-full py-3 rounded-xl bg-primary text-primary-foreground text-xs font-bold shadow-md hover:opacity-95 transition-all flex items-center justify-center gap-2"
                  >
                    <Navigation className="w-4 h-4" />
                    <span>Get Directions</span>
                  </a>

                  <a 
                    href={CAFE_CONFIG.phoneTel} 
                    className="w-full py-3 rounded-xl border border-border bg-muted hover:bg-card text-foreground text-xs font-bold shadow-xs transition-all flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4 text-primary" />
                    <span>Call Café</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Box: Embedded Google Map */}
            <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-border bg-card shadow-lg relative min-h-[380px] lg:min-h-[100%]">
              <iframe
                title="Flowvitality Geraldton Location Map"
                src={CAFE_CONFIG.googleMapsEmbedUrl}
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
