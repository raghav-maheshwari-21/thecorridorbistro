/* ==========================================================================
   THE CORRIDOR BISTRO — central site configuration
   --------------------------------------------------------------------------
   Every piece of copy, every image path and every contact detail lives here.
   Swap values (or drop new files into assets/img with the same names) and
   the layout updates without touching index.html, styles.css or main.js.

   Lines tagged  // PLACEHOLDER  are stand-ins: they were NOT supplied by the
   bistro and should be replaced with real content before launch.
   All photographs are royalty-free stock (Unsplash) standing in for real
   TCB photography. Keep the file names to replace them 1:1.
   ========================================================================== */
const SITE = {
  brand: {
    name: "The Corridor Bistro",
    short: "TCB",
    // Hero lockup: bold display word(s) + warm italic serif word.
    lockupBold: "THE CORRIDOR",
    lockupItalic: "Bistro",
    logo: "/assets/img/logo.svg",
    tagline: "Outdoor seating · Vegan options · Good for watching sport",
  },

  nav: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Menu Book", href: "#menu" },
    { label: "Shop Ambience", href: "#ambience" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact & Visit", href: "#contact" },
  ],

  contact: {
    phoneDisplay: "099770 23222",
    phoneHref: "tel:+919977023222",
    // Assumes the same number is on WhatsApp — confirm before launch.  // PLACEHOLDER
    whatsappHref: "https://wa.me/919977023222",
    addressLines: [
      "Service road, Super Corridor",
      "Near Chota Bangarda Square, Gandhi Nagar",
      "Indore, Madhya Pradesh 453112",
    ],
    shortLocation: "Super Corridor, Indore",
    landmark: "Near Chota Bangarda Square",
    mapLabel: "The Corridor Bistro, Super Corridor",
    mapQuery:
      "The Corridor Bistro, service road, Super Corridor, near Chota Bangarda Square, Gandhi Nagar, Indore, Madhya Pradesh 453112",
    mapImage: "/assets/img/location-map.svg",
  },

  // Day order follows JS Date.getDay(): 0 = Sunday. Times are 24h "HH:MM".
  hours: [
    { day: "Sunday", open: "11:00", close: "23:00" },
    { day: "Monday", open: "11:00", close: "23:00" },
    { day: "Tuesday", open: "11:00", close: "23:00" },
    { day: "Wednesday", open: "11:00", close: "23:00" },
    { day: "Thursday", open: "11:00", close: "23:00" },
    { day: "Friday", open: "11:00", close: "23:00" },
    { day: "Saturday", open: "11:00", close: "23:00" },
  ],

  // Leave a URL empty ("") to hide that icon.
  social: {
    instagram: "", // PLACEHOLDER — e.g. "https://instagram.com/yourhandle"
  },

  serviceOptions: ["Outdoor seating", "Vegan options", "Good for watching sport"],

  ratings: [
    { platform: "Zomato", score: "4.3", count: "153 votes" },
    { platform: "Swiggy", score: "4.4", count: "285 reviews" },
    { platform: "EazyDiner", score: "4.6", count: "248 reviews" },
  ],

  hero: {
    // Stable slots: hero-tunnel-01 … hero-tunnel-20. Slots are reused around
    // the tunnel walls, so 20 files fill ~48 planes.
    tunnelImages: Array.from({ length: 20 }, (_, i) =>
      `/assets/img/hero-tunnel-${String(i + 1).padStart(2, "0")}.jpg`
    ),
    staticFallback: "/assets/img/hero-tunnel-01.jpg",
  },

  marquee: [
    "Outdoor seating",
    "Vegan options",
    "Good for watching sport",
    "Super Corridor, Indore",
    "Call: 099770 23222",
    "Open daily 11 AM – 11 PM",
  ],

  story: {
    eyebrow: "Our Story",
    titleBold: "Good Food & Big Games on the",
    titleItalic: "Super Corridor",
    // PLACEHOLDER copy built only from supplied facts — rewrite in your own voice.
    paragraphs: [
      "Welcome to <strong>The Corridor Bistro</strong> — TCB to regulars — on the service road of Indore's Super Corridor, just near <strong>Chota Bangarda Square</strong>.",
      "Pull up a chair at our <strong>outdoor seating</strong>, pick from a menu that keeps <strong>vegan options</strong> on the table, and settle in — we're a good spot for <strong>watching sport</strong> with friends.",
      "We're open every day from 11 in the morning till 11 at night, so drop by for a slow lunch or a late match-night dinner.",
    ],
    badgeTitle: "Super Corridor",
    badgeSub: "Near Chota Bangarda Sq.",
    images: {
      main: { src: "/assets/img/story-storefront.jpg", alt: "Warm café counter and seating — placeholder for the TCB storefront" },
      inset: { src: "/assets/img/story-dish.jpg", alt: "Burger and fries served on a wooden board" },
    },
    stats: [
      { value: "Outdoor", label: "Open-air seating" },
      { value: "Vegan", label: "Options on the menu" },
      { value: "Live", label: "Sport on screen" },
    ],
  },

  menu: {
    eyebrow: "Interactive Menu",
    titleBold: "The Corridor",
    titleItalic: "Book Menu",
    intro: "Click, tap or use the arrow keys to turn through the pages.",
    // Page 1 is the cover. Every other page is a chapter. `items` may list
    // dish names; leave empty until the real menu is supplied.
    pages: [
      { type: "cover" },
      {
        id: "menu-page-02",
        kicker: "Chapter 01", // PLACEHOLDER chapter titles & blurbs
        title: "Burgers & Grills",
        blurb: "Stacked, toasted and made for sharing over a match.",
        image: "/assets/img/menu-page-02.jpg",
        alt: "Burger with a basket of fries",
        items: [],
      },
      {
        id: "menu-page-03",
        kicker: "Chapter 02",
        title: "Indian Kitchen",
        blurb: "Comforting curries and breads from the bistro kitchen.",
        image: "/assets/img/menu-page-03.jpg",
        alt: "Bowls of Indian curry with rice",
        items: [],
      },
      {
        id: "menu-page-04",
        kicker: "Chapter 03",
        title: "Coffee & Coolers",
        blurb: "Hot brews and chilled glasses for long evenings outdoors.",
        image: "/assets/img/menu-page-04.jpg",
        alt: "Iced coffee in a tall glass",
        items: [],
      },
      {
        id: "menu-page-05",
        kicker: "Chapter 04",
        title: "Vegan Corner",
        blurb: "Plant-based plates — ask our team for today's vegan picks.",
        image: "/assets/img/menu-page-05.jpg",
        alt: "Colourful vegetable bowl with avocado and chickpeas",
        vegan: true,
        items: [],
      },
      {
        id: "menu-page-06",
        kicker: "Chapter 05",
        title: "Pizzas & Plates",
        blurb: "Big plates for the table when the game goes to extra time.",
        image: "/assets/img/menu-page-06.jpg",
        alt: "Pizza on a wooden table",
        items: [],
      },
      { type: "back" },
    ],
  },

  ambience: {
    eyebrow: "Shop Ambience",
    titleBold: "Evenings at the",
    titleItalic: "Corridor",
    intro: "Open-air tables, warm evening light and the big game on screen.",
    cardTitle: "A Welcoming Destination",
    // PLACEHOLDER copy built from supplied service options.
    cardText:
      "Find us on the service road of the Super Corridor near Chota Bangarda Square. Expect <strong>outdoor seating</strong>, <strong>vegan options</strong> and a crowd that's here for the <strong>sport</strong>.",
    image: { src: "/assets/img/ambience-night.jpg", alt: "Warmly lit bistro dining room in the evening — placeholder for TCB ambience" },
    imageBadge: "Night Bistro • Super Corridor",
  },

  gallery: {
    eyebrow: "Visual Gallery",
    titleBold: "Moments at",
    titleItalic: "TCB",
    intro: "A glimpse of the plates, the pours and the evenings.",
    images: [
      { src: "/assets/img/gallery-ambience-01.jpg", alt: "Outdoor bistro seating with string lights", kicker: "Open air", caption: "Outdoor Seating", feature: true },
      { src: "/assets/img/gallery-food-01.jpg", alt: "Double cheeseburger close-up", kicker: "From the grill", caption: "Burgers" },
      { src: "/assets/img/gallery-food-02.jpg", alt: "Indian curries in copper bowls", kicker: "Kitchen", caption: "Indian Plates" },
      { src: "/assets/img/gallery-food-03.jpg", alt: "Chocolate milkshake topped with cookies", kicker: "Coolers", caption: "Shakes" },
      { src: "/assets/img/gallery-food-04.jpg", alt: "Latte art in a ceramic cup", kicker: "Brews", caption: "Coffee" },
    ],
  },

  visit: {
    eyebrow: "Find & Contact Us",
    titleBold: "Visit",
    titleItalic: "The Corridor Bistro",
    intro: "Service road, Super Corridor, near Chota Bangarda Square, Indore.",
    hoursTitle: "Hours & Contact",
    hoursText: "Open all week — same hours every day.",
  },

  footer: {
    blurb:
      "The Corridor Bistro — outdoor seating, vegan options and live sport on the service road of Super Corridor, Indore.",
    copyright: "© 2026 The Corridor Bistro. All rights reserved. Super Corridor, Indore.",
    credit: "", // optional design credit
    navTitle: "Navigation",
    navLinks: [
      { label: "Home", href: "#home" },
      { label: "About the Bistro", href: "#about" },
      { label: "Interactive Menu Book", href: "#menu" },
      { label: "Shop Ambience", href: "#ambience" },
      { label: "Photo Gallery", href: "#gallery" },
    ],
    outletTitle: "Outlet & Timing",
  },
};
export default SITE;
