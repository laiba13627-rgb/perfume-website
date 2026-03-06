import Image from "next/image";
import Link from "next/link";
import HomeCarousel from "./components/HomeCarousel";
import Accordion from "./components/Accordion";

// Home page: unique images (different from products, about, cart, blogs)
const categories = [
  { name: "Men", href: "/products?category=men", image: "/category-men.png", label: "Men Perfumes" },
  { name: "Women", href: "/products?category=women", image: "/category-women.png", label: "Women Perfumes" },
];

const bestSellers = [
  { id: 1, name: "Divine", price: "$89", image: "/divine-perfume.png", badge: "Best Seller" },
  { id: 2, name: "Rose Garden", price: "$95", image: "/rose-garden.png", badge: null },
  { id: 3, name: "Amber Night", price: "$79", image: "/amber-night.png", badge: "New" },
  { id: 4, name: "Citrus Bloom", price: "$72", image: "/citrus-bloom.png", badge: null },
  { id: 5, name: "Velvet Woods", price: "$98", image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=400&q=80", badge: null },
  { id: 6, name: "White Lily", price: "$85", image: "/white-lily.png", badge: "Limited" },
  { id: 7, name: "Aseel Dubai", price: "$92", image: "/aseel-dubai.png", badge: null },
  { id: 8, name: "Opulence", price: "$105", image: "/opulence.png", badge: "Luxury" },
  { id: 9, name: "French Charm", price: "$88", image: "/french-charm.png", badge: null },
  { id: 10, name: "Miss Dior Rose", price: "$120", image: "/miss-dior.png", badge: null },
  { id: 11, name: "Flora Salvaggia", price: "$95", image: "/flora-salvaggia.png", badge: null },
  { id: 12, name: "Charm Women", price: "$88", image: "/charm-women.png", badge: null },
  { id: 13, name: "Lady Petal", price: "$78", image: "/lady-petal.png", badge: null },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FDE8E9] dark:bg-[#241616]">
      {/* Hero banner */}
      <section className="relative min-h-[85vh] flex flex-col md:flex-row max-w-6xl mx-auto">
        {/* Left: brand + copy + CTA */}
        <div className="flex-1 flex flex-col justify-center px-8 py-16 md:py-24 md:pl-16 md:pr-12">
          <h1 className="font-brand text-5xl md:text-6xl lg:text-7xl font-normal tracking-tight text-[#2d2a26] dark:text-[#FFF8F5] mb-6">
            AROMEA
          </h1>
          <p className="text-[#5c564f] dark:text-[#d4a88a] text-sm md:text-base leading-relaxed max-w-md mb-6">
            Share the love with a fragrance that speaks to the soul. Magnolia &amp; soft florals — elegant, timeless, unforgettable.
          </p>
          <div className="flex justify-start max-w-md">
            <Link
              href="/products"
              className="inline-block bg-gradient-to-r from-[#FF9A8B] to-[#e89080] hover:from-[#FF9A8B] hover:to-[#e8a0ac] text-white text-[11px] font-semibold tracking-wide uppercase px-4 py-2 rounded-full shadow-[0_2px_8px_rgba(255,154,139,0.4)] border border-[#FF9A8B]/50 transition-all hover:shadow-[0_4px_12px_rgba(255,154,139,0.5)]"
            >
              Buy Now
            </Link>
          </div>
        </div>

        {/* Right: product image with botanical feel */}
        <div className="flex-1 relative flex items-center justify-center px-8 py-12 md:py-24 md:pr-16 overflow-hidden">
          <div className="relative w-full max-w-md aspect-[4/5] flex items-end justify-center pink-perfume-image rounded-2xl overflow-hidden">
            {/* Decorative botanical accent */}
            <div
              className="absolute inset-0 pointer-events-none"
              aria-hidden
            >
              <div className="absolute -left-4 top-1/4 w-24 h-32 bg-gradient-to-b from-[#7a9e7a]/30 to-transparent rounded-full blur-2xl" />
              <div className="absolute -right-2 top-1/3 w-20 h-28 bg-gradient-to-b from-[#c4a77d]/20 to-transparent rounded-full blur-2xl" />
              <div className="absolute bottom-8 left-8 w-16 h-16 bg-[#e8b4a0]/40 rounded-full blur-xl" />
            </div>
            <Image
              src="/hero-divine.png"
              alt="Aromea — Divine fragrance with nature's touch"
              width={500}
              height={620}
              className="relative z-10 object-contain object-bottom drop-shadow-2xl"
              priority
              sizes="(max-width: 768px) 90vw, 500px"
            />
          </div>
        </div>
      </section>

      {/* Trust badges */}
      <section className="py-8 px-6 border-t border-[#e8c0c8] dark:border-[#5a3838] bg-white/50 dark:bg-[#352222]/90">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            <div className="flex items-center gap-3">
              <span className="flex items-center justify-center w-10 h-10 rounded-full bg-[#e8a0ac]/20 dark:bg-[#FF9A8B]/30 text-[#8b7355] dark:text-[#FF9A8B]" aria-hidden>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" /></svg>
              </span>
              <div>
                <p className="font-semibold text-[#2d2a26] dark:text-[#FFF8F5] text-sm">Free Shipping</p>
                <p className="text-xs text-[#5c564f] dark:text-[#d4a88a]">On orders over $50</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex items-center justify-center w-10 h-10 rounded-full bg-[#e8a0ac]/20 dark:bg-[#FF9A8B]/30 text-[#8b7355] dark:text-[#FF9A8B]" aria-hidden>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
              </span>
              <div>
                <p className="font-semibold text-[#2d2a26] dark:text-[#FFF8F5] text-sm">Secure Payment</p>
                <p className="text-xs text-[#5c564f] dark:text-[#d4a88a]">100% protected</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex items-center justify-center w-10 h-10 rounded-full bg-[#e8a0ac]/20 dark:bg-[#FF9A8B]/30 text-[#8b7355] dark:text-[#FF9A8B]" aria-hidden>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
              </span>
              <div>
                <p className="font-semibold text-[#2d2a26] dark:text-[#FFF8F5] text-sm">Premium Quality</p>
                <p className="text-xs text-[#5c564f] dark:text-[#d4a88a]">Authentic fragrances</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex items-center justify-center w-10 h-10 rounded-full bg-[#e8a0ac]/20 dark:bg-[#FF9A8B]/30 text-[#8b7355] dark:text-[#FF9A8B]" aria-hidden>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
              </span>
              <div>
                <p className="font-semibold text-[#2d2a26] dark:text-[#FFF8F5] text-sm">Easy Returns</p>
                <p className="text-xs text-[#5c564f] dark:text-[#d4a88a]">Within 30 days</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Carousel — Featured fragrances */}
      <section className="py-12 px-6 border-t border-[#e8c0c8] dark:border-[#5a3838]">
        <h2 className="font-brand text-2xl md:text-3xl text-[#2d2a26] dark:text-[#FFF8F5] mb-6 text-center">Discover Our Fragrances</h2>
        <HomeCarousel />
      </section>

      {/* Brand Story */}
      <section className="py-12 px-6 bg-[#FFE4DC]/60 dark:bg-[#3d2626]/95 border-t border-[#e8c0c8] dark:border-[#5a3838]">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-brand text-2xl md:text-3xl text-[#2d2a26] dark:text-[#FFF8F5] mb-4">Brand Story</h2>
          <p className="text-[#5c564f] dark:text-[#d4a88a] text-sm md:text-base leading-relaxed mb-6">
            Aromea was born from a love of elegant, lasting fragrances. We craft scents that feel both timeless and personal — from soft florals to warm woods and fresh citrus — so you can find your signature.
          </p>
          <Link
            href="/about"
            className="inline-block bg-gradient-to-r from-[#F8DDE6] to-[#FFD6C9] dark:from-[#352222] dark:to-[#3d2626] hover:from-[#f5d4e0] hover:to-[#FFC5B4] dark:hover:from-[#FF9A8B] dark:hover:to-[#FF9A8B] text-[#2d2a26] dark:text-[#FFE5D9] text-xs font-semibold tracking-wide uppercase px-4 py-2 rounded-full shadow-sm transition-all"
          >
            Read More
          </Link>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 px-6 bg-[#FFE4DC]/80 dark:bg-[#352222]/90 border-t border-[#e8c0c8] dark:border-[#5a3838]">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-brand text-3xl md:text-4xl text-[#2d2a26] dark:text-[#FFF8F5] mb-8 text-center">Shop by Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                href={cat.href}
                className="group relative aspect-[4/3] rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow"
              >
                <Image
                  src={cat.image}
                  alt={cat.label}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                  <span className="font-brand text-2xl md:text-3xl text-white">{cat.label}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-brand text-3xl md:text-4xl text-[#2d2a26] dark:text-[#FFF8F5] mb-4 text-center">Best Sellers</h2>
          <p className="text-[#5c564f] dark:text-[#d4a88a] text-center max-w-xl mx-auto mb-12">Our top fragrances, loved by many.</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
            {bestSellers.map((product) => (
              <Link
                key={product.id}
                href="/products"
                className="group bg-white rounded-lg overflow-hidden border border-[#e8e0d8] hover:shadow-lg hover:border-[#c4a77d]/40 transition-all"
              >
                <div className="aspect-[3/4] relative bg-[#FFE4DC]">
                  {product.badge && (
                    <span className="absolute top-2 left-2 z-10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide rounded bg-[#2d2a26] dark:bg-[#FF9A8B] text-[#FDECEF] dark:text-[#241616]">
                      {product.badge}
                    </span>
                  )}
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                  />
                </div>
                <div className="p-3 text-center">
                  <h3 className="font-brand text-sm md:text-base text-[#2d2a26] dark:text-[#FFE5D9] group-hover:text-[#8b7355] dark:group-hover:text-[#FF9A8B] truncate">{product.name}</h3>
                  <p className="text-[#8b7355] dark:text-[#d4a88a] font-semibold text-sm mt-0.5">{product.price}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/products"
              className="inline-block bg-[#2d2a26] dark:bg-[#FF9A8B] text-[#FDECEF] dark:text-[#241616] px-6 py-2.5 text-sm font-semibold rounded-full hover:bg-[#3d3a36] dark:hover:bg-[#FFE5D9] transition-colors"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Accordion at back of page */}
      <section className="py-16 px-6 border-t border-[#e8c0c8] dark:border-[#5a3838] bg-[#FFE4DC]/60 dark:bg-[#3d2626]/95">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-brand text-2xl md:text-3xl text-[#2d2a26] dark:text-[#FFF8F5] mb-6 text-center">Frequently Asked Questions</h2>
          <Accordion
            items={[
              {
                title: "How do I choose the right fragrance?",
                content: "Start by identifying notes you love — floral, woody, citrus, or oriental. Try samples on your skin, as perfume reacts with body chemistry. Apply to pulse points and wait a few minutes before deciding.",
              },
              {
                title: "How should I store my perfume?",
                content: "Keep bottles away from direct sunlight and heat. A cool, dry place like a drawer or cabinet is ideal. Stored well, quality fragrances can last for years.",
              },
              {
                title: "What is the difference between Eau de Toilette and Eau de Parfum?",
                content: "Eau de Parfum has a higher concentration of fragrance oils (typically 15–20%), so it lasts longer. Eau de Toilette is lighter (5–15%) and is often preferred for daytime or warmer weather.",
              },
              {
                title: "Do you offer shipping and returns?",
                content: "We offer free shipping on orders over $50. You can return unopened items within 30 days. See our Contact page for full details.",
              },
            ]}
          />
        </div>
      </section>
    </div>
  );
}
