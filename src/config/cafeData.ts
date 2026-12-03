export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: 'breakfast' | 'brunch_lunch' | 'bowls_smoothies' | 'coffee_drinks' | 'sweets';
  dietary: ('VG' | 'V' | 'GF')[];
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

export const CAFE_CONFIG = {
  name: "Flowvitality",
  tagline: "Fuel Your Flow.",
  subheadline: "Fresh food, great coffee and good vibes in the heart of Geraldton.",
  type: "Healthy-Living Café (Dine-in, Takeaway & Delivery)",
  address: "46 Gregory St, Geraldton WA 6530",
  googleMapsUrl: "https://maps.google.com/?q=46+Gregory+St,+Geraldton+WA+6530",
  phone: "(08) 9922 0123",
  phoneRaw: "0899220123",
  phoneTel: "tel:0899220123",
  email: "hello@flowvitality.com.au",
  priceRange: "$20–40 per person",
  rating: 4.5,
  reviewCount: 246,
  hours: {
    weekday: "Mon–Fri 6:30am–1:30pm",
    weekend: "Sat–Sun 7:00am–1:30pm",
    schedule: [
      { day: "Monday", openHour: 6.5, closeHour: 13.5, display: "6:30am – 1:30pm" },
      { day: "Tuesday", openHour: 6.5, closeHour: 13.5, display: "6:30am – 1:30pm" },
      { day: "Wednesday", openHour: 6.5, closeHour: 13.5, display: "6:30am – 1:30pm" },
      { day: "Thursday", openHour: 6.5, closeHour: 13.5, display: "6:30am – 1:30pm" },
      { day: "Friday", openHour: 6.5, closeHour: 13.5, display: "6:30am – 1:30pm" },
      { day: "Saturday", openHour: 7.0, closeHour: 13.5, display: "7:00am – 1:30pm" },
      { day: "Sunday", openHour: 7.0, closeHour: 13.5, display: "7:00am – 1:30pm" },
    ]
  },
  orderLinks: {
    uberEats: "https://www.ubereats.com",
    doorDash: "https://www.doordash.com",
    phone: "tel:0899220123"
  },
  social: {
    instagram: "https://instagram.com/flowvitality",
    facebook: "https://facebook.com/flowvitality"
  }
};

export const MENU_CATEGORIES = [
  { id: 'all', label: 'All Items' },
  { id: 'breakfast', label: 'Breakfast' },
  { id: 'brunch_lunch', label: 'Brunch & Lunch' },
  { id: 'bowls_smoothies', label: 'Bowls & Smoothies' },
  { id: 'coffee_drinks', label: 'Coffee & Drinks' },
  { id: 'sweets', label: 'Sweet Treats' },
] as const;

export const DIETARY_FILTERS = [
  { id: 'ALL', label: 'All' },
  { id: 'VG', label: 'Vegan', description: '100% Plant-based' },
  { id: 'V', label: 'Vegetarian', description: 'Vegetarian friendly' },
  { id: 'GF', label: 'Gluten-Free', description: 'Gluten-free available/recipe' },
] as const;

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'm1',
    name: "Brisket Benny's",
    description: "Eggs benedict with slow-cooked pulled beef brisket, poached free-range eggs, and rich house-made hollandaise on toasted artisanal sourdough.",
    price: "$26.50",
    category: 'brunch_lunch',
    dietary: [],
    image: "photo://eggs benedict with slow cooked beef brisket on sourdough",
    popular: true,
  },
  {
    id: 'm2',
    name: "Mexico Brisket Taco",
    description: "Slow-braised beef brisket with a crispy fried egg, fresh avocado, lime crema, cilantro, and tangy house chipotle salsa.",
    price: "$23.00",
    category: 'brunch_lunch',
    dietary: ['GF'],
    image: "photo://mexican brisket tacos with fried egg avocado salsa",
    popular: true,
  },
  {
    id: 'm3',
    name: "Signature Açai Bowl",
    description: "Pure organic açai blended smooth, topped with house almond granola, fresh berries, chia seeds, passionfruit, and peanut butter drip.",
    price: "$18.50",
    category: 'bowls_smoothies',
    dietary: ['VG', 'V', 'GF'],
    image: "photo://fresh acai bowl with berries granola and chia seeds",
    popular: true,
  },
  {
    id: 'm4',
    name: "Smashed Avo on Toast",
    description: "Freshly smashed avocado, toasted sesame and chia seed crunch, heirloom cherry tomatoes, whipped feta, and lemon herb oil.",
    price: "$19.50",
    category: 'breakfast',
    dietary: ['V', 'VG', 'GF'],
    image: "photo://smashed avocado toast with chia seeds and poached egg",
    popular: true,
  },
  {
    id: 'm5',
    name: "Tropical Vitality Smoothie",
    description: "Mango, passionfruit, pineapple, coconut water, turmeric, and plant protein for sunny coastal energy.",
    price: "$13.50",
    category: 'bowls_smoothies',
    dietary: ['VG', 'V', 'GF'],
    image: "photo://fresh tropical fruit smoothie glass jar",
    popular: true,
  },
  {
    id: 'm6',
    name: "Artisanal Flat White / Latte",
    description: "Locally roasted specialty espresso beans, steamed creamy milk or choice of oat, almond, or soy milk.",
    price: "$5.50",
    category: 'coffee_drinks',
    dietary: ['VG', 'V', 'GF'],
    image: "photo://flat white latte art coffee cup on wooden table",
    popular: true,
  },
  {
    id: 'm7',
    name: "Green Glow Goddess Bowl",
    description: "Kale, quinoa, roasted sweet potato, avocado, edamame, toasted pepitas, and green tahini dressing.",
    price: "$22.00",
    category: 'brunch_lunch',
    dietary: ['VG', 'V', 'GF'],
    image: "photo://healthy quinoa salad bowl with sweet potato avocado",
  },
  {
    id: 'm8',
    name: "Fluffy Ricotta Pancakes",
    description: "Triple stack pancakes served with berry compote, whipped vanilla mascarpone, and pure WA honey.",
    price: "$21.00",
    category: 'breakfast',
    dietary: ['V'],
    image: "photo://fluffy pancakes stack with berries syrup honey",
  },
  {
    id: 'm9',
    name: "Cold Pressed Green Detox Juice",
    description: "Green apple, celery, cucumber, kale, ginger, and fresh lemon cold-pressed daily.",
    price: "$11.00",
    category: 'coffee_drinks',
    dietary: ['VG', 'V', 'GF'],
    image: "photo://fresh green cold pressed juice bottle",
  },
  {
    id: 'm10',
    name: "Iced Caramel Macchiato",
    description: "Double shot espresso over ice, cold milk, and drizzled house salted caramel.",
    price: "$7.00",
    category: 'coffee_drinks',
    dietary: ['V', 'GF'],
    image: "photo://iced coffee latte glass with caramel drizzle",
  },
  {
    id: 'm11',
    name: "House Glacé Ice Cream & Sorbet",
    description: "Artisanal small-batch ice cream and plant-based fruit sorbet made with real fresh fruits.",
    price: "$8.50",
    category: 'sweets',
    dietary: ['V', 'VG', 'GF'],
    image: "photo://gourmet ice cream glacé scoops in bowl",
  },
  {
    id: 'm12',
    name: "Fresh Baked Artisanal Sourdough",
    description: "Warm daily-baked sourdough with cultured WA butter, fruit jam or avocado spread.",
    price: "$9.00",
    category: 'sweets',
    dietary: ['V', 'VG'],
    image: "photo://fresh sourdough bread slice with butter",
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    author: "Hiu Ching C.",
    rating: 5,
    date: "A week ago",
    comment: "Super friendly staff and the food came out unbelievably fast. I had the Mexico Brisket Taco and it was a dream. The coffee was top notch!",
    avatarText: "HC"
  },
  {
    id: 'r2',
    author: "Liam M.",
    rating: 5,
    date: "2 weeks ago",
    comment: "Hands down the best açai bowl in Geraldton! Loved the chill coastal vibe and plenty of vegan options. Will be coming back every weekend.",
    avatarText: "LM"
  },
  {
    id: 'r3',
    author: "Sarah K.",
    rating: 5,
    date: "1 month ago",
    comment: "The Brisket Benny's is insane! Tender slow-cooked brisket, perfect eggs, and great gluten-free bread choices. Service was warm and attentive.",
    avatarText: "SK"
  },
  {
    id: 'r4',
    author: "David R.",
    rating: 5,
    date: "1 month ago",
    comment: "Great spot for breakfast before heading out. Smoothies are top tier, coffee is smooth, and takeaway was ready right on time.",
    avatarText: "DR"
  }
];

export function getLiveStatus(): { isOpen: boolean; statusText: string; badgeColor: string } {
  // Use AWST (UTC+8) time for Geraldton WA
  const now = new Date();
  const utcMs = now.getTime() + (now.getTimezoneOffset() * 60000);
  const waTime = new Date(utcMs + (3600000 * 8)); // UTC+8
  
  const day = waTime.getDay(); // 0 = Sun, 1 = Mon ... 6 = Sat
  const hourDecimal = waTime.getHours() + (waTime.getMinutes() / 60);

  const isWeekend = day === 0 || day === 6;
  const openTime = isWeekend ? 7.0 : 6.5; // 7:00am or 6:30am
  const closeTime = 13.5; // 1:30pm

  if (hourDecimal >= openTime && hourDecimal < closeTime) {
    return {
      isOpen: true,
      statusText: "Open Now • Closes at 1:30pm",
      badgeColor: "bg-emerald-500/15 text-emerald-700 border-emerald-500/30",
    };
  } else {
    const nextOpen = isWeekend && day === 6 ? "7:00am" : "6:30am";
    return {
      isOpen: false,
      statusText: `Closed • Opens at ${nextOpen}`,
      badgeColor: "bg-amber-500/15 text-amber-800 border-amber-500/30",
    };
  }
}
