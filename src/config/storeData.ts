export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: 'breakfast' | 'hot_food' | 'burgers' | 'drinks' | 'snacks';
  tags: string[];
  image: string;
  popular?: boolean;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  avatarText: string;
}

export const STORE_CONFIG = {
  name: "Adams Store",
  tagline: "Rangeway's Home of Hot Chips, Loaded Burgers & Fresh Coffee",
  subheadline: "Your friendly local takeaway and convenience store in Rangeway, Geraldton. Hot breakfast rolls, crunchy chips, juicy burgers, barista coffee, cold drinks, and daily essentials.",
  type: "Takeaway, Convenience Store & Eatery",
  address: "3 Rifle Range Rd, Rangeway WA 6530",
  googleMapsUrl: "https://maps.google.com/?q=3+Rifle+Range+Rd,+Rangeway+WA+6530",
  googleMapsDirectionsUrl: "https://www.google.com/maps/dir/?api=1&destination=3+Rifle+Range+Rd,+Rangeway+WA+6530",
  googleMapsEmbedUrl: "https://maps.google.com/maps?q=3%20Rifle%20Range%20Rd,%20Rangeway%20WA%206530&t=&z=16&ie=UTF8&iwloc=&output=embed",
  phone: "(08) 9921 7008",
  phoneRaw: "0899217008",
  phoneTel: "tel:0899217008",
  email: "hello@adamsstore.com.au",
  priceRange: "Under $20 per person",
  rating: 4.4,
  reviewCount: 158,
  waitTimeNotice: "⚡ Current Wait Time: ~10–15 mins for hot pickup orders. Walk-ins & phone orders welcome!",
  hours: {
    weekday: "Mon–Sat 6:00am–6:00pm",
    sunday: "Sun 7:00am–4:00pm",
    schedule: [
      { day: "Monday", openHour: 6.0, closeHour: 18.0, display: "6:00am – 6:00pm" },
      { day: "Tuesday", openHour: 6.0, closeHour: 18.0, display: "6:00am – 6:00pm" },
      { day: "Wednesday", openHour: 6.0, closeHour: 18.0, display: "6:00am – 6:00pm" },
      { day: "Thursday", openHour: 6.0, closeHour: 18.0, display: "6:00am – 6:00pm" },
      { day: "Friday", openHour: 6.0, closeHour: 18.0, display: "6:00am – 6:00pm" },
      { day: "Saturday", openHour: 6.0, closeHour: 18.0, display: "6:00am – 6:00pm" },
      { day: "Sunday", openHour: 7.0, closeHour: 16.0, display: "7:00am – 4:00pm" },
    ]
  },
  social: {
    facebook: "https://www.facebook.com/Adams-Store-Geraldton-106019680921944/",
    googleReviews: "https://maps.google.com/?q=3+Rifle+Range+Rd,+Rangeway+WA+6530"
  }
};

export const MENU_CATEGORIES = [
  { id: 'all', label: 'All Items' },
  { id: 'breakfast', label: 'Breakfast' },
  { id: 'hot_food', label: 'Hot Food & Chips' },
  { id: 'burgers', label: 'Burgers & Rolls' },
  { id: 'drinks', label: 'Drinks & Coffee' },
  { id: 'snacks', label: 'Snacks & Sweets' },
] as const;

export const MENU_TAG_FILTERS = [
  { id: 'ALL', label: 'All' },
  { id: 'Local Fav', label: 'Local Favs' },
  { id: 'Hot Bite', label: 'Hot Bites' },
  { id: 'Quick Pick', label: 'Quick Picks' },
  { id: 'Kids Choice', label: 'Kids Choice' },
  { id: 'Vegetarian', label: 'Vegetarian' },
] as const;

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'm1',
    name: "Hot Chips & Rich Gravy",
    description: "Crispy golden hot chips seasoned to perfection, smothered in our famous hot savory gravy or chicken salt.",
    price: "$6.50",
    category: 'hot_food',
    tags: ['Local Fav', 'Hot Bite', 'Quick Pick'],
    image: "photo://crispy hot french fries with gravy in takeaway box",
    popular: true,
  },
  {
    id: 'm2',
    name: "Famous Bacon & Egg Roll",
    description: "Double crispy Australian bacon, two freshly fried eggs, melted cheese and BBQ or tomato sauce on a soft toasted bun.",
    price: "$11.50",
    category: 'breakfast',
    tags: ['Local Fav', 'Hot Bite'],
    image: "photo://bacon and egg breakfast roll on toasted brioche bun",
    popular: true,
  },
  {
    id: 'm3',
    name: "Adams Works Burger",
    description: "100% Aussie beef patty, grilled bacon, fried egg, sliced beetroot, melted cheddar, caramelised onion, lettuce & tomato on a sesame bun.",
    price: "$15.50",
    category: 'burgers',
    tags: ['Local Fav', 'Hot Bite'],
    image: "photo://juicy works beef burger with bacon egg cheese beetroot",
    popular: true,
  },
  {
    id: 'm4',
    name: "Crumbed Fish & Chips Combo",
    description: "Golden battered or crumbed fish fillet with a generous scoop of hot chips, fresh lemon wedge & tartar sauce.",
    price: "$16.00",
    category: 'hot_food',
    tags: ['Local Fav', 'Hot Bite'],
    image: "photo://fish and chips with lemon tartar sauce takeaway",
    popular: true,
  },
  {
    id: 'm5',
    name: "Classic Steak Sandwich",
    description: "Tender beef steak, caramelised onions, melted cheese, crisp lettuce, fresh tomato & house BBQ sauce on thick toasted white bread.",
    price: "$16.50",
    category: 'burgers',
    tags: ['Hot Bite', 'Local Fav'],
    image: "photo://steak sandwich on toasted bread with onions and sauce",
    popular: true,
  },
  {
    id: 'm6',
    name: "Barista Espresso & Hot Chocolate",
    description: "Freshly brewed flat white, cappuccino, latte, long black, or velvety hot chocolate made with fresh WA milk.",
    price: "$5.00",
    category: 'drinks',
    tags: ['Quick Pick', 'Local Fav'],
    image: "photo://barista flat white coffee cup takeaway",
    popular: true,
  },
  {
    id: 'm7',
    name: "Golden Potato Scallops & Chiko Roll",
    description: "Crispy house-made potato scallops and crunchy hot Chiko rolls cooked golden and crisp to order.",
    price: "$4.50",
    category: 'hot_food',
    tags: ['Quick Pick', 'Kids Choice'],
    image: "photo://crispy potato scallops and hot takeaway snacks",
  },
  {
    id: 'm8',
    name: "Loaded Ham & Cheese Toastie",
    description: "Thick sliced white sourdough toastie loaded with melted cheddar cheese, shaved leg ham, and toasted extra crispy.",
    price: "$8.50",
    category: 'burgers',
    tags: ['Quick Pick', 'Kids Choice'],
    image: "photo://crispy toasted ham and cheese sandwich cut in half",
  },
  {
    id: 'm9',
    name: "Fresh Hot Meat Pies & Sausage Rolls",
    description: "Golden flaky pastry pies filled with seasoned minced beef, steak & cheese, or hot spiced sausage rolls.",
    price: "$6.50",
    category: 'hot_food',
    tags: ['Quick Pick', 'Hot Bite'],
    image: "photo://aussie meat pie and golden sausage roll takeaway",
  },
  {
    id: 'm10',
    name: "Ice Cold Milkshakes & Thickshakes",
    description: "Rich creamy milkshakes in chocolate, strawberry, vanilla, banana, or caramel, blended with scoop of ice cream.",
    price: "$7.50",
    category: 'drinks',
    tags: ['Kids Choice', 'Local Fav'],
    image: "photo://chocolate milkshake in glass with whipped cream",
  },
  {
    id: 'm11',
    name: "Frozen Slushies & Bottled Soda",
    description: "Ice cold fruit slushies, 600ml bottled soft drinks, iced teas, flavoured milks, and energy drinks from the cooler.",
    price: "$4.50",
    category: 'drinks',
    tags: ['Quick Pick', 'Kids Choice'],
    image: "photo://frozen red and blue slushie cup ice cold",
  },
  {
    id: 'm12',
    name: "Convenience Sweets, Ice Creams & Chips",
    description: "Peters Drumsticks, Magnums, Cornettos, confectionery lollies, chips, and daily pantry convenience essentials.",
    price: "$4.00",
    category: 'snacks',
    tags: ['Kids Choice', 'Quick Pick', 'Vegetarian'],
    image: "photo://ice cream cone drumstick wrapped sweets snack bar",
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    author: "Mark T.",
    rating: 5,
    date: "1 week ago",
    comment: "Best hot chips in Geraldton! Great fast service, love stopping by Adams Store for lunch whenever I'm in Rangeway.",
    avatarText: "MT"
  },
  {
    id: 'r2',
    author: "Chloe S.",
    rating: 5,
    date: "2 weeks ago",
    comment: "The bacon & egg roll is top notch! Eggs cooked fresh, bacon super crispy and the coffee is always piping hot.",
    avatarText: "CS"
  },
  {
    id: 'r3',
    author: "Jason P.",
    rating: 5,
    date: "3 weeks ago",
    comment: "Super convenient store with everything you need. Friendly staff, awesome burgers, and classic Aussie hot pies!",
    avatarText: "JP"
  },
  {
    id: 'r4',
    author: "Amanda W.",
    rating: 5,
    date: "1 month ago",
    comment: "Always quick for a phone order pickup. Food is piping hot, portion sizes are huge, and prices are super affordable.",
    avatarText: "AW"
  }
];

export function getLiveStatus(): { isOpen: boolean; statusText: string; badgeColor: string } {
  // AWST time zone (UTC+8) for Rangeway, Geraldton WA
  const now = new Date();
  const utcMs = now.getTime() + (now.getTimezoneOffset() * 60000);
  const waTime = new Date(utcMs + (3600000 * 8)); // UTC+8
  
  const day = waTime.getDay(); // 0 = Sun, 1 = Mon ... 6 = Sat
  const hourDecimal = waTime.getHours() + (waTime.getMinutes() / 60);

  const isSunday = day === 0;
  const openTime = isSunday ? 7.0 : 6.0; // 7:00am on Sunday, 6:00am Mon-Sat
  const closeTime = isSunday ? 16.0 : 18.0; // 4:00pm on Sunday, 6:00pm Mon-Sat

  if (hourDecimal >= openTime && hourDecimal < closeTime) {
    const closingHourText = isSunday ? "4:00pm" : "6:00pm";
    return {
      isOpen: true,
      statusText: `Open Now • Closes at ${closingHourText}`,
      badgeColor: "bg-emerald-500/20 text-emerald-800 border-emerald-600/40 font-bold",
    };
  } else {
    const nextOpen = isSunday ? "6:00am (Mon)" : (day === 6 ? "7:00am (Sun)" : "6:00am");
    return {
      isOpen: false,
      statusText: `Closed Now • Opens at ${nextOpen}`,
      badgeColor: "bg-amber-500/20 text-amber-900 border-amber-600/40 font-bold",
    };
  }
}
