export const BLOG_CATEGORY_OPTIONS = ["All", "Fragrance Tips", "Perfume Trends", "Seasonal Scents", "Gift Guides", "Behind the Scenes"] as const;
export type BlogCategoryFilter = (typeof BLOG_CATEGORY_OPTIONS)[number];

export type PostCategory = "Fragrance Tips" | "Perfume Trends" | "Seasonal Scents" | "Gift Guides" | "Behind the Scenes";

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  author: string;
  readTimeMinutes: number;
  category: PostCategory;
  tags: string[];
  productSuggestion?: { name: string; url: string };
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "how-to-choose-perfume",
    title: "How to Choose Your Signature Scent",
    excerpt: "Tips for finding a fragrance that feels like you — from testing on skin to understanding notes.",
    content: "Finding a fragrance that feels like you starts with testing on skin — perfume reacts with your body chemistry. Try a few notes you love: floral, woody, fresh, or oriental. Spray on wrists and wait a few minutes before deciding. Your signature scent should make you feel confident and memorable. Pair this floral journey with our Rose Garden Eau de Parfum for a classic, timeless option.",
    image: "/blog-1.png",
    date: "Feb 20, 2025",
    author: "Elena Moreau",
    readTimeMinutes: 4,
    category: "Fragrance Tips",
    tags: ["#Floral", "#Luxury", "#Tips"],
    productSuggestion: { name: "Rose Garden Eau de Parfum", url: "/products" },
  },
  {
    slug: "storing-perfume",
    title: "How to Store Perfume So It Lasts",
    excerpt: "Keep your fragrances fresh and long-lasting with these simple storage tips.",
    content: "Keep your bottles away from direct sunlight and heat. A cool, dry place like a drawer or cabinet is ideal. Avoid the bathroom if it gets steamy. Stored well, quality fragrances can last for years and keep their character. Treat your collection with care — each bottle deserves a proper home.",
    image: "/blog-storing-perfume.png",
    date: "Feb 15, 2025",
    author: "Elena Moreau",
    readTimeMinutes: 3,
    category: "Fragrance Tips",
    tags: ["#Tips", "#Care"],
  },
  {
    slug: "mothers-day-gift",
    title: "Best Perfumes to Gift for Mother's Day",
    excerpt: "Our top picks for elegant, memorable gifts that she'll love.",
    content: "Our Magnolia and Rose Garden collections are perfect for Mother's Day — elegant, timeless, and loved by all. Pair with a handwritten note for a gift she'll remember. We offer gift wrapping and delivery so you can send love from afar. Consider Divine or White Lily for a delicate, unforgettable surprise.",
    image: "/blog-mothers-day.png",
    date: "Feb 10, 2025",
    author: "Sophie Laurent",
    readTimeMinutes: 5,
    category: "Gift Guides",
    tags: ["#Gift", "#Floral", "#Luxury"],
    productSuggestion: { name: "Divine or White Lily", url: "/products" },
  },
  {
    slug: "spring-fragrances-2025",
    title: "Spring 2025: Fresh & Floral Picks",
    excerpt: "Light, airy scents that capture the season — citrus, green, and blooming florals.",
    content: "Spring calls for scents that feel like a breeze through a garden. Think citrus top notes, green accords, and soft florals. This year we're loving fresh, transparent compositions that last without overwhelming. Discover our seasonal edit and find your spring signature.",
    image: "/blog-floral-picks.png",
    date: "Feb 8, 2025",
    author: "Sophie Laurent",
    readTimeMinutes: 4,
    category: "Seasonal Scents",
    tags: ["#Floral", "#Seasonal", "#Fresh"],
  },
  {
    slug: "oud-and-unisex-trends",
    title: "Oud & Unisex: The Trends Defining 2025",
    excerpt: "Why unisex and woody-oud fragrances are taking over — and how to wear them.",
    content: "Unisex and oud-forward fragrances continue to dominate. Bold, complex, and versatile, they work for any occasion. We break down how to layer and wear these statement scents. Velvet Woods is our go-to for a modern woody-unisex option.",
    image: "/blog-2.png",
    date: "Feb 5, 2025",
    author: "Elena Moreau",
    readTimeMinutes: 5,
    category: "Perfume Trends",
    tags: ["#Unisex", "#Oud", "#Trends"],
    productSuggestion: { name: "Velvet Woods", url: "/products" },
  },
  {
    slug: "behind-the-scenes-aromea",
    title: "Behind the Scenes: How Aromea Creates a Scent",
    excerpt: "From idea to bottle — a peek into our creative process and craftsmanship.",
    content: "Every Aromea fragrance starts with a story. Our perfumers travel for inspiration, then blend in our atelier until the formula is perfect. We use high-quality ingredients and traditional methods to ensure each bottle meets our standards. This is the Aromea way: passion, patience, and precision.",
    image: "/blog-behind-scenes.png",
    date: "Feb 1, 2025",
    author: "Sophie Laurent",
    readTimeMinutes: 6,
    category: "Behind the Scenes",
    tags: ["#Brand", "#Luxury", "#BehindTheScenes"],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function getRelatedPosts(currentSlug: string, category: PostCategory, limit = 3): BlogPost[] {
  const sameCategory = BLOG_POSTS.filter((p) => p.slug !== currentSlug && p.category === category);
  const rest = BLOG_POSTS.filter((p) => p.slug !== currentSlug && p.category !== category);
  return [...sameCategory, ...rest].slice(0, limit);
}
