import {
  Feature,
  HeroSlide,
  PromoBanner,
} from "@/types";

export const heroSlides: HeroSlide[] = [
  {
    id: "1",
    image: "/hero/hero-1.jpg",
    headline: "MORE TO DISCOVER.",
    description:
      "Explore practical essentials, thoughtful upgrades and unexpected finds selected for modern everyday life.",
    ctaText: "SHOP THE COLLECTION",
    ctaLink: "/shop",
    secondaryCtaText: "EXPLORE NEW ARRIVALS",
    secondaryCtaLink: "/new-arrivals",
  },
];

export const editorialIntro = {
  heading: "GOOD THINGS,\nWELL CHOSEN.",
  text: "From everyday essentials to unexpected upgrades, Cardenas Partners brings together products designed to make everyday life a little better.",
};

export const features: Feature[] = [
  {
    id: "1",
    icon: "truck",
    title: "Considered Shipping",
    description: "Free shipping on orders over $75. Delivered in 3–5 business days.",
  },
  {
    id: "2",
    icon: "shield",
    title: "Secure Checkout",
    description: "Your payment information is protected with industry-standard encryption.",
  },
  {
    id: "3",
    icon: "rotate",
    title: "Easy Returns",
    description: "Hassle-free 30-day returns on most items. We make it simple.",
  },
  {
    id: "4",
    icon: "headphones",
    title: "Customer Support",
    description: "Our team is available Mon–Fri to help with orders and questions.",
  },
  {
    id: "5",
    icon: "star",
    title: "Curated Quality",
    description: "Every product is selected for usefulness, design, and everyday value.",
  },
];

export const dealsEndTime = new Date(Date.now() + 1000 * 60 * 60 * 18).toISOString();

export const homepageDealsSlugs = [
  "stoneware-dinner-set",
  "slim-power-bank",
  "bath-towel-set",
  "facial-gua-sha-set",
  "ceramic-accent-lamp",
  "packing-cubes-set",
] as const;

export const homepageBestsellerSlugs = [
  "electric-kettle",
  "yoga-mat",
  "dog-bed",
  "bath-towel-set",
  "slim-power-bank",
  "canvas-market-tote",
  "stoneware-dinner-set",
  "trail-daypack",
] as const;

export const homepageFeaturedSlugs = [
  "electric-kettle",
  "stoneware-dinner-set",
  "ceramic-accent-lamp",
  "canvas-market-tote",
] as const;

export const homepageNewArrivalSlugs = [
  "digital-picture-frame",
  "enameled-cast-iron-skillet",
  "magnetic-building-tiles",
  "linen-weighted-eye-mask",
  "packing-cubes-set",
  "collapsible-camping-lantern",
] as const;

export const weeklyEditThemes = [
  {
    id: "home",
    title: "THE HOME EDIT",
    description: "Quiet upgrades for kitchens, tables, and everyday rituals.",
    image: "/banners/featured.jpg",
    productSlugs: ["stoneware-dinner-set", "electric-kettle", "modular-storage-bins"],
    href: "/categories/home-kitchen",
  },
  {
    id: "work",
    title: "THE WORK EDIT",
    description: "Clean desk essentials that keep focus without the noise.",
    image: "/banners/about.jpg",
    productSlugs: ["cork-desk-organizer", "usb-c-multiport-hub", "slim-power-bank"],
    href: "/categories/office-supplies",
  },
  {
    id: "weekend",
    title: "THE WEEKEND EDIT",
    description: "Light gear for outdoor days, short trips, and slow mornings.",
    image: "/banners/promo-1.jpg",
    productSlugs: ["trail-daypack", "packing-cubes-set", "collapsible-camping-lantern"],
    href: "/categories/outdoor",
  },
] as const;

export const limitedFindSlug = "stoneware-dinner-set";

export const promotionalBanner: PromoBanner = {
  id: "1",
  title: "FOR A LIMITED TIME",
  description:
    "A refined selection of finds with thoughtful pricing — available while inventory lasts.",
  buttonText: "Shop Limited Finds",
  buttonLink: "/shop?sale=true",
  image: "/banners/promo-1.jpg",
};

export const aboutSection = {
  title: "A BETTER WAY TO BROWSE.",
  description:
    "Cardenas Partners brings together practical products, everyday essentials and unexpected finds in one carefully curated marketplace.",
  checklist: [
    "Curated across electronics, home, wellness, travel, and more",
    "Editorial presentation with practical everyday value",
    "Reliable shipping and responsive customer care",
    "A calm shopping experience from browse to checkout",
  ],
  buttonText: "Our Story",
  buttonLink: "/about",
  image: "/banners/about.jpg",
};

export const featuredCollection = {
  title: "THE CURRENT EDIT",
  description: "A focused selection of pieces shaping the season.",
  bannerImage: "/banners/featured.jpg",
  categorySlug: "home-kitchen",
};

export const bestSellerTabs = [
  { label: "All", slug: "all" },
  { label: "Home", slug: "home-kitchen" },
  { label: "Tech", slug: "electronics" },
  { label: "Wellness", slug: "health-wellness" },
  { label: "Outdoor", slug: "outdoor" },
];

export const newsletter = {
  title: "THE GOOD STUFF, OCCASIONALLY.",
  description: "New arrivals, thoughtful finds and deals worth knowing about.",
  placeholder: "Your email address",
  buttonText: "Subscribe",
};

export const announcementBar = "CURATED FINDS FOR EVERYDAY LIVING.";

export const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];
