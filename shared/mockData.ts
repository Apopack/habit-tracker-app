import type {
  Persona, Flight, Restaurant, Store, WellnessService, Entertainment,
  JourneyTemplate, AppNotification, SecurityCheckpoint, MapPoint, Booking, MenuItem,
} from "./schema";

export const personas: Persona[] = [
  { id: "experientialist", name: "The Experientialist", tagline: "Discover, taste, share", icon: "Camera", color: "#E67E22" },
  { id: "logistics", name: "The Logistics Expert", tagline: "Efficient & on-time", icon: "Clock", color: "#2E75B6" },
  { id: "anxious", name: "The Calm Seeker", tagline: "Clear guidance, no stress", icon: "Shield", color: "#27AE60" },
  { id: "parent", name: "The Family Navigator", tagline: "Kids-friendly & easy", icon: "Heart", color: "#E74C3C" },
  { id: "luxury", name: "The Luxury Connector", tagline: "Premium & exclusive", icon: "Crown", color: "#8E44AD" },
];

export const interestOptions = [
  "Local Food", "Shopping", "Art & Culture", "Wellness", "Quiet Spaces",
  "Photography", "Work Spaces", "Family Zones", "Bars & Lounges", "Beauty & Spa",
];

export const dietaryOptions = [
  "Vegetarian", "Vegan", "Gluten-Free", "Halal", "Kosher", "Nut-Free", "Dairy-Free", "No Restrictions",
];

export const sampleFlight: Flight = {
  id: "fl-001",
  flightNumber: "SQ321",
  airline: "Singapore Airlines",
  airlineLogo: "",
  origin: { code: "SIN", name: "Singapore Changi Airport", city: "Singapore" },
  destination: { code: "DXB", name: "Dubai International Airport", city: "Dubai" },
  departureTime: "2026-03-19T15:00:00",
  arrivalTime: "2026-03-19T20:45:00",
  gate: "B47",
  terminal: "Terminal 3",
  status: "on-time",
};

export const securityCheckpoints: SecurityCheckpoint[] = [
  { id: "sc-1", name: "Security A", terminal: "Terminal 3", waitTimeMinutes: 8, status: "open" },
  { id: "sc-2", name: "Security B", terminal: "Terminal 3", waitTimeMinutes: 15, status: "busy" },
  { id: "sc-3", name: "Security C", terminal: "Terminal 2", waitTimeMinutes: 5, status: "open" },
];

const menuItems: MenuItem[] = [
  { id: "m1", name: "Hainanese Chicken Rice", description: "Fragrant rice with tender poached chicken", price: 12, dietary: ["gluten-free"], isPopular: true },
  { id: "m2", name: "Laksa", description: "Spicy coconut noodle soup with prawns", price: 14, dietary: [], isPopular: true },
  { id: "m3", name: "Kaya Toast Set", description: "Traditional toast with coconut jam, soft-boiled eggs & coffee", price: 8, dietary: ["vegetarian"] },
  { id: "m4", name: "Satay Platter", description: "Grilled skewers with peanut sauce", price: 16, dietary: ["gluten-free"] },
];

export const restaurants: Restaurant[] = [
  {
    id: "r-001", name: "Changi Hawker Street", cuisine: "Singaporean", description: "Authentic local hawker dishes in a vibrant open-air setting. Experience the best of Singapore's street food culture.",
    image: "", rating: 4.8, reviewCount: 1247, priceLevel: 2, waitTimeMinutes: 10, distance: "3 min walk",
    terminal: "Terminal 3", gate: "Near B40", hours: "6:00 AM - 11:00 PM", isOpen: true,
    tags: ["Local & Authentic", "Quick Bite", "Budget-Friendly"], isLocal: true,
    chefStory: "Run by 3rd-generation hawker families who bring their heritage recipes to the airport.",
    menu: menuItems,
  },
  {
    id: "r-002", name: "The Orchid Lounge", cuisine: "International Fine Dining", description: "Elegant dining with panoramic runway views. Seasonal tasting menus featuring local and international flavors.",
    image: "", rating: 4.6, reviewCount: 523, priceLevel: 4, waitTimeMinutes: 5, distance: "5 min walk",
    terminal: "Terminal 3", gate: "Near B50", hours: "11:00 AM - 10:30 PM", isOpen: true,
    tags: ["Luxury", "Sit-Down", "Runway Views"], isLocal: false,
    menu: [
      { id: "m5", name: "Wagyu Beef Tataki", description: "A5 wagyu with yuzu ponzu", price: 38, dietary: ["gluten-free"] },
      { id: "m6", name: "Lobster Thermidor", description: "Classic French preparation with cognac cream", price: 45, dietary: [] },
    ],
  },
  {
    id: "r-003", name: "Tigress Brewery", cuisine: "Craft Beer & Gastropub", description: "Local craft beers paired with elevated bar food. 12 rotating taps featuring Southeast Asian breweries.",
    image: "", rating: 4.5, reviewCount: 891, priceLevel: 3, waitTimeMinutes: 0, distance: "2 min walk",
    terminal: "Terminal 3", gate: "Near B44", hours: "10:00 AM - 12:00 AM", isOpen: true,
    tags: ["Bars & Lounges", "Local & Authentic", "Sit-Down"], isLocal: true,
    menu: [
      { id: "m7", name: "Tiger Pale Ale", description: "Crisp and refreshing local craft ale", price: 10, dietary: ["vegan"] },
      { id: "m8", name: "Chili Crab Fries", description: "Loaded fries with Singapore chili crab sauce", price: 14, dietary: [] },
    ],
  },
  {
    id: "r-004", name: "Green Bowl", cuisine: "Healthy & Plant-Based", description: "Fresh, colorful bowls and smoothies made with locally sourced ingredients. Perfect fuel for your journey.",
    image: "", rating: 4.7, reviewCount: 634, priceLevel: 2, waitTimeMinutes: 5, distance: "4 min walk",
    terminal: "Terminal 3", gate: "Near B35", hours: "5:30 AM - 9:00 PM", isOpen: true,
    tags: ["Quick Bite", "Budget-Friendly", "Healthy"], isLocal: true,
    menu: [
      { id: "m9", name: "Açaí Power Bowl", description: "Açaí, granola, fresh fruits, honey", price: 13, dietary: ["vegan", "gluten-free"] },
      { id: "m10", name: "Teriyaki Tofu Bowl", description: "Brown rice, grilled tofu, edamame, avocado", price: 15, dietary: ["vegan"] },
    ],
  },
  {
    id: "r-005", name: "Dim Sum Garden", cuisine: "Cantonese", description: "Handcrafted dim sum and traditional Cantonese dishes, served in a beautiful garden-inspired space.",
    image: "", rating: 4.4, reviewCount: 412, priceLevel: 3, waitTimeMinutes: 20, distance: "6 min walk",
    terminal: "Terminal 3", gate: "Near B30", hours: "7:00 AM - 10:00 PM", isOpen: true,
    tags: ["Sit-Down", "Local & Authentic"], isLocal: false,
    menu: [
      { id: "m11", name: "Har Gow", description: "Crystal shrimp dumplings (4 pcs)", price: 9, dietary: [] },
      { id: "m12", name: "Char Siu Bao", description: "BBQ pork buns (3 pcs)", price: 8, dietary: [] },
    ],
  },
  {
    id: "r-006", name: "Café Bon Voyage", cuisine: "French Café", description: "Artisan pastries, specialty coffee, and light French fare. A cozy spot to relax before your flight.",
    image: "", rating: 4.3, reviewCount: 756, priceLevel: 2, waitTimeMinutes: 3, distance: "1 min walk",
    terminal: "Terminal 3", gate: "Near B47", hours: "5:00 AM - 11:00 PM", isOpen: true,
    tags: ["Quick Bite", "Budget-Friendly", "Coffee"], isLocal: false,
    menu: [
      { id: "m13", name: "Croissant & Latte Set", description: "Buttery croissant with specialty latte", price: 9, dietary: ["vegetarian"] },
      { id: "m14", name: "Croque Monsieur", description: "Classic French ham & cheese toasted sandwich", price: 12, dietary: [] },
    ],
  },
  {
    id: "r-007", name: "Peranakan Place", cuisine: "Peranakan / Nyonya", description: "Experience the unique fusion of Chinese-Malay flavors. A celebration of Straits-born culinary heritage.",
    image: "", rating: 4.9, reviewCount: 332, priceLevel: 3, waitTimeMinutes: 15, distance: "7 min walk",
    terminal: "Terminal 3", gate: "Near B25", hours: "10:00 AM - 9:30 PM", isOpen: true,
    tags: ["Local & Authentic", "Sit-Down", "Culture"], isLocal: true,
    chefStory: "Chef Lily's Peranakan recipes have been passed down through five generations of her family.",
    menu: [
      { id: "m15", name: "Ayam Buah Keluak", description: "Chicken braised with black nut in spiced gravy", price: 22, dietary: ["gluten-free"] },
      { id: "m16", name: "Kueh Pie Tee", description: "Crispy pastry shells filled with julienned vegetables", price: 10, dietary: ["vegetarian"] },
    ],
  },
  {
    id: "r-008", name: "Ramen Yokocho", cuisine: "Japanese", description: "Rich, umami-packed ramen bowls with handmade noodles. Quick service, incredible flavor.",
    image: "", rating: 4.6, reviewCount: 1089, priceLevel: 2, waitTimeMinutes: 8, distance: "3 min walk",
    terminal: "Terminal 3", gate: "Near B42", hours: "7:00 AM - 10:30 PM", isOpen: true,
    tags: ["Quick Bite", "Budget-Friendly"], isLocal: false,
    menu: [
      { id: "m17", name: "Tonkotsu Ramen", description: "Rich pork bone broth, chashu, soft egg", price: 16, dietary: [] },
      { id: "m18", name: "Vegetable Miso Ramen", description: "Fermented miso broth, seasonal vegetables", price: 14, dietary: ["vegetarian"] },
    ],
  },
];

export const stores: Store[] = [
  {
    id: "s-001", name: "DFS Duty Free", category: "Duty-Free", description: "Premium spirits, tobacco, fragrances, and confectionery at tax-free prices.",
    image: "", terminal: "Terminal 3", gate: "Near B40", hours: "24 hours", isOpen: true,
    priceLevel: 3, tags: ["Duty-Free", "Luxury"], isLocal: false, hasSpecialOffer: true,
    specialOfferText: "20% off selected fragrances",
  },
  {
    id: "s-002", name: "The Straits Collection", category: "Local Goods", description: "Handcrafted souvenirs, batik textiles, and Peranakan-inspired homeware by local artisans.",
    image: "", terminal: "Terminal 3", gate: "Near B35", hours: "7:00 AM - 11:00 PM", isOpen: true,
    priceLevel: 2, tags: ["Local Goods", "Souvenirs", "Artisan"], isLocal: true, hasSpecialOffer: false,
    artisanStory: "These handwoven batik pieces are created by a women's cooperative in Kampong Gelam.",
  },
  {
    id: "s-003", name: "TWG Tea Boutique", category: "Food & Beverage", description: "Luxury tea brand born in Singapore. Over 800 fine harvested teas from around the world.",
    image: "", terminal: "Terminal 3", gate: "Near B45", hours: "6:00 AM - 12:00 AM", isOpen: true,
    priceLevel: 3, tags: ["Local Goods", "Luxury", "Gifts"], isLocal: true, hasSpecialOffer: true,
    specialOfferText: "Free tea tasting with purchase over $30",
  },
  {
    id: "s-004", name: "Apple Store Express", category: "Tech", description: "Latest Apple products, accessories, and tech support.",
    image: "", terminal: "Terminal 3", gate: "Near B50", hours: "8:00 AM - 10:00 PM", isOpen: true,
    priceLevel: 4, tags: ["Tech", "Electronics"], isLocal: false, hasSpecialOffer: false,
  },
  {
    id: "s-005", name: "Charles & Keith", category: "Fashion", description: "Singapore-born fashion label. Shoes, bags, and accessories with contemporary design.",
    image: "", terminal: "Terminal 3", gate: "Near B38", hours: "7:00 AM - 11:00 PM", isOpen: true,
    priceLevel: 2, tags: ["Fashion", "Local Goods", "Accessories"], isLocal: true, hasSpecialOffer: true,
    specialOfferText: "Exclusive airport collection - 15% off",
  },
  {
    id: "s-006", name: "Gucci", category: "Luxury Brands", description: "Italian luxury fashion and leather goods.",
    image: "", terminal: "Terminal 3", gate: "Near B48", hours: "9:00 AM - 10:00 PM", isOpen: true,
    priceLevel: 4, tags: ["Luxury", "Fashion"], isLocal: false, hasSpecialOffer: false,
  },
  {
    id: "s-007", name: "Kinokuniya", category: "Books", description: "Asia's leading bookstore chain with an extensive collection of international titles.",
    image: "", terminal: "Terminal 3", gate: "Near B32", hours: "7:00 AM - 11:00 PM", isOpen: true,
    priceLevel: 2, tags: ["Books", "Gifts"], isLocal: false, hasSpecialOffer: false,
  },
  {
    id: "s-008", name: "Bengawan Solo", category: "Food & Beverage", description: "Iconic Singaporean confectionery. Famous for pandan layer cake and kueh lapis.",
    image: "", terminal: "Terminal 3", gate: "Near B43", hours: "6:00 AM - 11:00 PM", isOpen: true,
    priceLevel: 1, tags: ["Local Goods", "Souvenirs", "Food"], isLocal: true, hasSpecialOffer: false,
    artisanStory: "A beloved Singaporean brand since 1979, every cake is baked fresh daily.",
  },
];

export const wellnessServices: WellnessService[] = [
  {
    id: "w-001", name: "Be Relax Spa", category: "spa", description: "Full-body and chair massages to melt away travel tension. Expert therapists using premium oils.",
    image: "", terminal: "Terminal 3", duration: 30, price: 55, rating: 4.7, reviewCount: 823,
    availableSlots: ["12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM"], tags: ["Massage", "Relaxation"],
  },
  {
    id: "w-002", name: "Tranquil Garden", category: "meditation", description: "Guided meditation pods with nature sounds and aromatherapy. Find your center before flying.",
    image: "", terminal: "Terminal 3", duration: 20, price: 0, rating: 4.9, reviewCount: 456,
    availableSlots: ["Open Access"], tags: ["Free", "Meditation", "Quiet"],
  },
  {
    id: "w-003", name: "Aerofit Studio", category: "fitness", description: "Yoga and stretching sessions designed for travelers. Release tension from long flights.",
    image: "", terminal: "Terminal 3", duration: 45, price: 25, rating: 4.5, reviewCount: 312,
    availableSlots: ["12:00 PM", "1:00 PM", "2:00 PM"], tags: ["Yoga", "Fitness", "Stretching"],
  },
  {
    id: "w-004", name: "Snooze Lounge", category: "sleep", description: "Private sleep pods with adjustable lighting, white noise, and fresh linens. Recharge in comfort.",
    image: "", terminal: "Terminal 3", duration: 60, price: 35, rating: 4.6, reviewCount: 678,
    availableSlots: ["Available Now", "1:00 PM", "2:00 PM", "3:00 PM"], tags: ["Sleep", "Rest", "Privacy"],
  },
  {
    id: "w-005", name: "Refresh Showers", category: "shower", description: "Premium shower suites with luxury amenities, towels, and toiletries. Feel refreshed and ready.",
    image: "", terminal: "Terminal 3", duration: 30, price: 18, rating: 4.4, reviewCount: 1024,
    availableSlots: ["Available Now", "12:30 PM", "1:00 PM"], tags: ["Shower", "Refresh"],
  },
  {
    id: "w-006", name: "The Grooming Bar", category: "grooming", description: "Quick haircuts, shaves, and grooming touch-ups. Look your best on arrival.",
    image: "", terminal: "Terminal 3", duration: 25, price: 30, rating: 4.3, reviewCount: 289,
    availableSlots: ["12:15 PM", "1:00 PM", "1:45 PM"], tags: ["Haircut", "Grooming"],
  },
];

export const entertainment: Entertainment[] = [
  {
    id: "e-001", name: "Rain Vortex", category: "art", description: "The world's tallest indoor waterfall at 40 meters. A breathtaking centerpiece of Changi's Jewel complex.",
    image: "", terminal: "Terminal 3", isFree: true, currentVisitors: 47, isPhotoSpot: true,
    tags: ["Iconic", "Must-See", "Photography"],
  },
  {
    id: "e-002", name: "Butterfly Garden", category: "art", description: "Tropical garden home to over 1,000 butterflies. An enchanting natural oasis in the airport.",
    image: "", terminal: "Terminal 3", isFree: true, currentVisitors: 23, isPhotoSpot: true,
    tags: ["Nature", "Family-Friendly", "Photography"],
  },
  {
    id: "e-003", name: "Changi Experience Studio", category: "culture", description: "Interactive multimedia exhibition showcasing the story of Changi Airport through immersive technology.",
    image: "", terminal: "Terminal 3", isFree: false, currentVisitors: 15, isPhotoSpot: true,
    tags: ["Interactive", "Culture", "Technology"],
  },
  {
    id: "e-004", name: "Entertainment Deck", category: "gaming", description: "Free gaming zone with Xbox, PlayStation, and retro arcade machines. A gamer's paradise.",
    image: "", terminal: "Terminal 3", isFree: true, currentVisitors: 31, isPhotoSpot: false,
    tags: ["Gaming", "Free", "Fun"],
  },
  {
    id: "e-005", name: "Canopy Park", category: "art", description: "Rooftop garden with walking nets, mirror maze, hedge maze, and topiary walk. Adventure above the clouds.",
    image: "", terminal: "Terminal 3", isFree: false, currentVisitors: 52, isPhotoSpot: true,
    tags: ["Adventure", "Photography", "Family-Friendly"],
  },
  {
    id: "e-006", name: "Kinetic Rain", category: "art", description: "Mesmerizing kinetic sculpture of 1,216 bronze droplets performing a graceful aerial ballet.",
    image: "", terminal: "Terminal 3", isFree: true, currentVisitors: 18, isPhotoSpot: true,
    tags: ["Art", "Iconic", "Photography"],
  },
];

export const journeyTemplates: JourneyTemplate[] = [
  {
    id: "jt-001", name: "Foodie's Escape", description: "Taste the best of Singapore in your layover", persona: "experientialist", duration: "3h",
    tags: ["Food", "Local", "Photography"],
    items: [
      { id: "ji-1", time: "12:00", endTime: "12:15", title: "Clear Security", description: "Security Checkpoint A — ~8 min wait", type: "transit", icon: "Shield" },
      { id: "ji-2", time: "12:15", endTime: "13:00", title: "Changi Hawker Street", description: "Try Hainanese Chicken Rice & Laksa", type: "dining", location: "Near Gate B40", icon: "UtensilsCrossed" },
      { id: "ji-3", time: "13:00", endTime: "13:30", title: "The Straits Collection", description: "Browse local artisan souvenirs", type: "retail", location: "Near Gate B35", icon: "ShoppingBag" },
      { id: "ji-4", time: "13:30", endTime: "14:00", title: "Rain Vortex", description: "Photo opportunity at the iconic waterfall", type: "entertainment", location: "Jewel", icon: "Camera" },
      { id: "ji-5", time: "14:00", endTime: "14:30", title: "Café Bon Voyage", description: "Specialty coffee near your gate", type: "dining", location: "Near Gate B47", icon: "Coffee" },
      { id: "ji-6", time: "14:30", endTime: "15:00", title: "Head to Gate B47", description: "10 min buffer before departure", type: "flight", location: "Gate B47", icon: "Plane" },
    ],
  },
  {
    id: "jt-002", name: "Quick & Efficient", description: "Maximize your time with zero stress", persona: "logistics", duration: "1.5h",
    tags: ["Efficient", "Quick", "Business"],
    items: [
      { id: "ji-7", time: "13:00", endTime: "13:10", title: "Security Fast Lane", description: "Priority security — ~5 min", type: "transit", icon: "Shield" },
      { id: "ji-8", time: "13:10", endTime: "13:40", title: "Quick Ramen at Yokocho", description: "Fast, filling, delicious", type: "dining", location: "Near Gate B42", icon: "UtensilsCrossed" },
      { id: "ji-9", time: "13:40", endTime: "14:00", title: "DFS Duty Free", description: "Pick up pre-ordered items", type: "retail", location: "Near Gate B40", icon: "ShoppingBag" },
      { id: "ji-10", time: "14:00", endTime: "14:30", title: "Wait at Gate", description: "Relax and prepare for boarding", type: "flight", location: "Gate B47", icon: "Plane" },
    ],
  },
  {
    id: "jt-003", name: "Luxury Relax", description: "Premium relaxation and indulgence", persona: "luxury", duration: "4h",
    tags: ["Luxury", "Spa", "Fine Dining"],
    items: [
      { id: "ji-11", time: "11:00", endTime: "11:10", title: "Priority Security", description: "Fast track — ~3 min", type: "transit", icon: "Shield" },
      { id: "ji-12", time: "11:10", endTime: "12:10", title: "Be Relax Spa", description: "60-minute full body massage", type: "wellness", location: "Terminal 3", icon: "Sparkles" },
      { id: "ji-13", time: "12:10", endTime: "13:10", title: "The Orchid Lounge", description: "Fine dining with runway views", type: "dining", location: "Near Gate B50", icon: "UtensilsCrossed" },
      { id: "ji-14", time: "13:10", endTime: "13:40", title: "Gucci", description: "Browse the latest collection", type: "retail", location: "Near Gate B48", icon: "ShoppingBag" },
      { id: "ji-15", time: "13:40", endTime: "14:10", title: "TWG Tea Boutique", description: "Tea tasting experience", type: "retail", location: "Near Gate B45", icon: "Coffee" },
      { id: "ji-16", time: "14:10", endTime: "14:30", title: "Head to Gate", description: "Arrive relaxed and refreshed", type: "flight", location: "Gate B47", icon: "Plane" },
    ],
  },
  {
    id: "jt-004", name: "Family Adventure", description: "Fun for the whole family", persona: "parent", duration: "3h",
    tags: ["Family", "Fun", "Relaxed"],
    items: [
      { id: "ji-17", time: "12:00", endTime: "12:15", title: "Family Security Lane", description: "Family-friendly security — ~10 min", type: "transit", icon: "Shield" },
      { id: "ji-18", time: "12:15", endTime: "12:45", title: "Butterfly Garden", description: "Kids will love the 1,000 butterflies!", type: "entertainment", location: "Terminal 3", icon: "Heart" },
      { id: "ji-19", time: "12:45", endTime: "13:30", title: "Green Bowl", description: "Healthy, kid-friendly options available", type: "dining", location: "Near Gate B35", icon: "UtensilsCrossed" },
      { id: "ji-20", time: "13:30", endTime: "14:15", title: "Entertainment Deck", description: "Gaming zone — fun for all ages", type: "entertainment", location: "Terminal 3", icon: "Gamepad2" },
      { id: "ji-21", time: "14:15", endTime: "14:30", title: "Walk to Gate B47", description: "Relaxed walk with buffer time", type: "flight", location: "Gate B47", icon: "Plane" },
    ],
  },
  {
    id: "jt-005", name: "Art & Culture", description: "Discover Changi's artistic side", persona: "experientialist", duration: "3.5h",
    tags: ["Art", "Culture", "Photography"],
    items: [
      { id: "ji-22", time: "11:30", endTime: "11:45", title: "Clear Security", description: "Security Checkpoint A — ~8 min", type: "transit", icon: "Shield" },
      { id: "ji-23", time: "11:45", endTime: "12:15", title: "Kinetic Rain", description: "Watch the mesmerizing bronze sculpture ballet", type: "entertainment", location: "Terminal 3", icon: "Camera" },
      { id: "ji-24", time: "12:15", endTime: "13:00", title: "Rain Vortex & Canopy Park", description: "World's tallest indoor waterfall + rooftop garden", type: "entertainment", location: "Jewel", icon: "Camera" },
      { id: "ji-25", time: "13:00", endTime: "13:45", title: "Peranakan Place", description: "Cultural dining experience with heritage recipes", type: "dining", location: "Near Gate B25", icon: "UtensilsCrossed" },
      { id: "ji-26", time: "13:45", endTime: "14:15", title: "Changi Experience Studio", description: "Interactive exhibition about Changi's story", type: "entertainment", location: "Terminal 3", icon: "Sparkles" },
      { id: "ji-27", time: "14:15", endTime: "14:30", title: "Head to Gate", description: "Gate B47 — 10 min walk", type: "flight", location: "Gate B47", icon: "Plane" },
    ],
  },
];

export const notifications: AppNotification[] = [
  { id: "n-001", type: "gate-change", title: "Gate Updated", message: "Your gate has been confirmed: B47", time: "10 min ago", read: false, urgent: false },
  { id: "n-002", type: "offer", title: "Special Offer", message: "20% off fragrances at DFS Duty Free — today only!", time: "25 min ago", read: false, urgent: false },
  { id: "n-003", type: "general", title: "Welcome to Changi!", message: "Explore Singapore's best airport. We've prepared recommendations just for you.", time: "1 hr ago", read: true, urgent: false },
  { id: "n-004", type: "booking", title: "Booking Confirmed", message: "Your spa session at Be Relax is confirmed for 1:00 PM.", time: "2 hr ago", read: true, urgent: false },
];

export const sampleBookings: Booking[] = [
  { id: "b-001", type: "wellness", itemName: "Be Relax Spa — 30min Massage", time: "1:00 PM", status: "confirmed", location: "Terminal 3" },
];

export const mapPoints: MapPoint[] = [
  { id: "mp-1", name: "Gate B25", type: "gate", x: 10, y: 40, terminal: "Terminal 3", floor: 2 },
  { id: "mp-2", name: "Gate B30", type: "gate", x: 18, y: 40, terminal: "Terminal 3", floor: 2 },
  { id: "mp-3", name: "Gate B35", type: "gate", x: 28, y: 40, terminal: "Terminal 3", floor: 2 },
  { id: "mp-4", name: "Gate B38", type: "gate", x: 35, y: 40, terminal: "Terminal 3", floor: 2 },
  { id: "mp-5", name: "Gate B40", type: "gate", x: 42, y: 40, terminal: "Terminal 3", floor: 2 },
  { id: "mp-6", name: "Gate B42", type: "gate", x: 48, y: 40, terminal: "Terminal 3", floor: 2 },
  { id: "mp-7", name: "Gate B43", type: "gate", x: 52, y: 40, terminal: "Terminal 3", floor: 2 },
  { id: "mp-8", name: "Gate B44", type: "gate", x: 55, y: 40, terminal: "Terminal 3", floor: 2 },
  { id: "mp-9", name: "Gate B45", type: "gate", x: 58, y: 40, terminal: "Terminal 3", floor: 2 },
  { id: "mp-10", name: "Gate B47", type: "gate", x: 65, y: 40, terminal: "Terminal 3", floor: 2 },
  { id: "mp-11", name: "Gate B48", type: "gate", x: 68, y: 40, terminal: "Terminal 3", floor: 2 },
  { id: "mp-12", name: "Gate B50", type: "gate", x: 75, y: 40, terminal: "Terminal 3", floor: 2 },
  { id: "mp-13", name: "Changi Hawker Street", type: "restaurant", x: 42, y: 60, terminal: "Terminal 3", floor: 2 },
  { id: "mp-14", name: "The Orchid Lounge", type: "restaurant", x: 75, y: 60, terminal: "Terminal 3", floor: 2 },
  { id: "mp-15", name: "Café Bon Voyage", type: "restaurant", x: 65, y: 55, terminal: "Terminal 3", floor: 2 },
  { id: "mp-16", name: "DFS Duty Free", type: "store", x: 42, y: 70, terminal: "Terminal 3", floor: 2 },
  { id: "mp-17", name: "Be Relax Spa", type: "wellness", x: 50, y: 70, terminal: "Terminal 3", floor: 2 },
  { id: "mp-18", name: "Security A", type: "security", x: 30, y: 80, terminal: "Terminal 3", floor: 2 },
  { id: "mp-19", name: "Security B", type: "security", x: 55, y: 80, terminal: "Terminal 3", floor: 2 },
  { id: "mp-20", name: "Restroom B40", type: "restroom", x: 43, y: 50, terminal: "Terminal 3", floor: 2 },
  { id: "mp-21", name: "Restroom B47", type: "restroom", x: 66, y: 50, terminal: "Terminal 3", floor: 2 },
  { id: "mp-22", name: "Charging Station 1", type: "charging", x: 38, y: 45, terminal: "Terminal 3", floor: 2 },
  { id: "mp-23", name: "Charging Station 2", type: "charging", x: 60, y: 45, terminal: "Terminal 3", floor: 2 },
  { id: "mp-24", name: "Rain Vortex", type: "entertainment", x: 50, y: 25, terminal: "Terminal 3", floor: 2 },
  { id: "mp-25", name: "Butterfly Garden", type: "entertainment", x: 30, y: 25, terminal: "Terminal 3", floor: 2 },
];
