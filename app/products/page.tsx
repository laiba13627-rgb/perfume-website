"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Modal from "../components/Modal";

// Products page: unique images (different from home, about, cart, blogs)
const products = [
  { id: 1, name: "Divine", price: "$89", image: "/divine-perfume.png", notes: "Floral, Citrus, Fresh", badge: "Best Seller" },
  { id: 2, name: "Rose Garden", price: "$95", image: "/rose-garden.png", notes: "Floral, Rose, Musk", badge: null },
  { id: 3, name: "Amber Night", price: "$79", image: "/amber-night.png", notes: "Woody, Amber, Oriental", badge: "New" },
  { id: 4, name: "Citrus Bloom", price: "$72", image: "/citrus-bloom.png", notes: "Citrus, Floral, Fresh", badge: null },
  { id: 5, name: "Velvet Woods", price: "$98", image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=500&q=80", notes: "Woody, Spicy, Unisex", badge: null },
  { id: 6, name: "White Lily", price: "$85", image: "/white-lily.png", notes: "Floral, Clean, Delicate", badge: "Limited" },
  { id: 7, name: "Aseel Dubai", price: "$92", image: "/aseel-dubai.png", notes: "Oriental, Amber, Luxe", badge: null },
  { id: 8, name: "Opulence", price: "$105", image: "/opulence.png", notes: "Luxury, Woody, Elegant", badge: "Luxury" },
  { id: 9, name: "French Charm", price: "$88", image: "/french-charm.png", notes: "Floral, Warm, Feminine", badge: null },
  { id: 10, name: "Miss Dior Rose", price: "$120", image: "/miss-dior.png", notes: "Floral, Rose, Elegant", badge: null },
  { id: 11, name: "Flora Salvaggia", price: "$95", image: "/flora-salvaggia.png", notes: "Fresh, Floral, Natural", badge: null },
  { id: 12, name: "Charm Women", price: "$88", image: "/charm-women.png", notes: "Luxury, Warm, Feminine", badge: null },
  { id: 13, name: "Lady Petal", price: "$78", image: "/lady-petal.png", notes: "Floral, Delicate, Feminine", badge: null },
];

const reviews: Record<number, { rating: number; count: number }> = {
  1: { rating: 4.8, count: 124 },
  2: { rating: 4.9, count: 89 },
  3: { rating: 4.7, count: 156 },
  4: { rating: 4.6, count: 98 },
  5: { rating: 4.8, count: 112 },
  6: { rating: 4.7, count: 76 },
  7: { rating: 4.8, count: 94 },
  8: { rating: 4.9, count: 67 },
  9: { rating: 4.7, count: 82 },
  10: { rating: 4.9, count: 156 },
  11: { rating: 4.8, count: 91 },
  12: { rating: 4.7, count: 88 },
  13: { rating: 4.6, count: 73 },
};

function StarRating({ rating }: { rating: number }) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className="text-amber-500 text-sm">
          {i <= full ? "★" : i === full + 1 && half ? "★" : "☆"}
        </span>
      ))}
    </div>
  );
}

type Product = (typeof products)[number];

export default function ProductsPage() {
  const [cartModalOpen, setCartModalOpen] = useState(false);
  const [addedProduct, setAddedProduct] = useState<Product | null>(null);

  const handleAddToCart = (product: Product) => {
    setAddedProduct(product);
    setCartModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FDE8E9]">
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h1 className="font-brand text-4xl md:text-5xl text-[#2d2a26] mb-4 text-center">Our Collection</h1>
        <p className="text-[#5c564f] text-center max-w-2xl mx-auto mb-12">
          Discover our range of elegant fragrances, crafted for those who appreciate timeless scent.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => {
            const review = reviews[product.id];
            return (
              <article
                key={product.id}
                className="group bg-white rounded-xl overflow-hidden shadow-sm border border-[#e8e0d8] hover:shadow-lg hover:border-[#c4a77d]/40 transition-all flex flex-col"
              >
                {/* Big perfume image */}
                <div className="aspect-[3/4] relative bg-[#FFE4DC] pink-perfume-image rounded-t-xl overflow-hidden">
                  {product.badge && (
                    <span className="absolute top-3 left-3 z-10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide rounded bg-[#2d2a26] text-[#FDECEF]">
                      {product.badge}
                    </span>
                  )}
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-contain object-center p-4 group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h2 className="font-brand text-xl text-[#2d2a26] group-hover:text-[#8b7355]">{product.name}</h2>
                  {/* Description — smell notes */}
                  <p className="text-sm text-[#5c564f] mt-2">{product.notes}</p>
                  {/* Price */}
                  <p className="text-[#8b7355] font-semibold mt-2">{product.price}</p>
                  {/* Reviews */}
                  <div className="flex items-center gap-2 mt-2">
                    <StarRating rating={review.rating} />
                    <span className="text-xs text-[#6b655d]">{review.rating} ({review.count} reviews)</span>
                  </div>
                  {/* Add to cart */}
                  <button
                    type="button"
                    onClick={() => handleAddToCart(product)}
                    className="mt-4 w-full bg-[#2d2a26] text-[#FDECEF] py-3 font-semibold uppercase text-sm tracking-wide rounded-lg hover:bg-[#3d3a36] transition-colors"
                  >
                    Add to cart
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <Modal
        isOpen={cartModalOpen}
        onClose={() => setCartModalOpen(false)}
        title="Added to cart"
      >
        {addedProduct && (
          <div className="space-y-4">
            <div className="flex justify-center">
              <div className="relative w-24 h-32 rounded-lg overflow-hidden bg-[#FFE4DC] flex-shrink-0">
                <Image
                  src={addedProduct.image}
                  alt={addedProduct.name}
                  fill
                  className="object-contain object-center p-2"
                  sizes="96px"
                />
              </div>
            </div>
            <p className="text-sm text-[#5c564f] text-center">
              <span className="font-semibold text-[#2d2a26]">{addedProduct.name}</span>
              {" "}({addedProduct.price}) has been added to your cart.
            </p>
            <div className="flex flex-col gap-2 pt-2">
              <Link
                href="/cart"
                onClick={() => setCartModalOpen(false)}
                className="w-full text-center px-4 py-3 text-sm font-semibold bg-[#2d2a26] text-[#FDECEF] rounded-lg hover:bg-[#3d3a36] transition-colors"
              >
                View cart
              </Link>
              <button
                type="button"
                onClick={() => setCartModalOpen(false)}
                className="px-4 py-2 text-sm text-[#5c564f] hover:text-[#2d2a26]"
              >
                Continue shopping
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
