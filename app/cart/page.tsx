"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

type CartItem = {
  id: number;
  name: string;
  image: string;
  size: string;
  priceNum: number;
  quantity: number;
  limitedStock?: boolean;
};

// Cart page: unique images (different from home, products, about, blogs)
const ALL_PRODUCTS = [
  { id: 1, name: "Divine", priceNum: 89, image: "/divine-perfume.png", notes: "Floral, Citrus, Fresh" },
  { id: 2, name: "Rose Garden", priceNum: 95, image: "/rose-garden.png", notes: "Floral, Rose, Musk" },
  { id: 3, name: "Amber Night", priceNum: 79, image: "/amber-night.png", notes: "Woody, Amber, Oriental" },
  { id: 4, name: "Citrus Bloom", priceNum: 72, image: "/citrus-bloom.png", notes: "Citrus, Floral, Fresh" },
  { id: 5, name: "Velvet Woods", priceNum: 98, image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=500&q=80", notes: "Woody, Spicy, Unisex" },
  { id: 6, name: "White Lily", priceNum: 85, image: "/white-lily.png", notes: "Floral, Clean, Delicate" },
];

const SIZES = ["30ml", "50ml", "100ml"];
const SHIPPING_THRESHOLD = 50;
const SHIPPING_COST = 5.99;
const TAX_RATE = 0.08;
const GIFT_WRAP_COST = 4.99;
const PROMO_CODE = "AROMEA10";
const PROMO_DISCOUNT = 0.1;

const initialCart: CartItem[] = [
  { id: 1, name: "Divine", image: "/divine-perfume.png", size: "50ml", priceNum: 89, quantity: 1, limitedStock: true },
  { id: 2, name: "Rose Garden", image: "/rose-garden.png", size: "50ml", priceNum: 95, quantity: 1 },
  { id: 3, name: "Amber Night", image: "/amber-night.png", size: "100ml", priceNum: 79, quantity: 2 },
  { id: 4, name: "Citrus Bloom", image: "/citrus-bloom.png", size: "50ml", priceNum: 72, quantity: 2 },
  { id: 5, name: "Velvet Woods", image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=500&q=80", size: "30ml", priceNum: 98, quantity: 1 },
  { id: 6, name: "White Lily", image: "/white-lily.png", size: "50ml", priceNum: 85, quantity: 1, limitedStock: true },
];

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>(initialCart);
  const [giftWrap, setGiftWrap] = useState(false);
  const [personalNote, setPersonalNote] = useState("");
  const [promoInput, setPromoInput] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState("");

  const subtotal = cart.reduce((sum, item) => sum + item.priceNum * item.quantity, 0);
  const discount = promoApplied ? subtotal * PROMO_DISCOUNT : 0;
  const afterDiscount = subtotal - discount;
  const shipping = afterDiscount >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const tax = (afterDiscount + (giftWrap ? GIFT_WRAP_COST : 0) + shipping) * TAX_RATE;
  const total = afterDiscount + (giftWrap ? GIFT_WRAP_COST : 0) + shipping + tax;

  const crossSellProducts = ALL_PRODUCTS.filter((p) => !cart.some((c) => c.id === p.id)).slice(0, 4);

  function updateQty(id: number, delta: number) {
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item))
    );
  }

  function removeItem(id: number) {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }

  function applyPromo() {
    if (promoInput.toUpperCase() === PROMO_CODE) {
      setPromoApplied(true);
      setPromoError("");
    } else {
      setPromoError("Invalid code. Try AROMEA10 for 10% off.");
    }
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-[#FDE8E9]">
        <section className="max-w-4xl mx-auto px-6 py-16">
          <h1 className="font-brand text-4xl md:text-5xl text-[#2d2a26] mb-8">Your Cart</h1>
          <div className="bg-white border border-[#e8e0d8] rounded-xl p-12 text-center shadow-sm">
            <p className="text-[#5c564f] text-lg mb-6">Your cart is empty.</p>
            <p className="text-[#6b655d] mb-8">Add something beautiful from our collection.</p>
            <Link
              href="/products"
              className="inline-block bg-[#2d2a26] text-[#FDECEF] px-8 py-3.5 font-semibold tracking-wide uppercase text-sm rounded-lg hover:bg-[#3d3a36] transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDE8E9]">
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 md:py-16">
        <h1 className="font-brand text-4xl md:text-5xl text-[#2d2a26] mb-8">Your Cart</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* ——— Left: Gift wrap box + Product Summary ——— */}
          <div className="lg:col-span-2 space-y-6">
            {/* Gift wrap — small box on left */}
            <div className="bg-white rounded-xl border border-[#e8e0d8] shadow-sm p-4 flex items-center gap-4">
              <div className="w-12 h-12 shrink-0 rounded-lg bg-[#FFE4DC] border border-[#e8c0c8] flex items-center justify-center" aria-hidden>
                <svg className="w-6 h-6 text-[#8b7355]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <label className="flex-1 flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={giftWrap}
                  onChange={(e) => setGiftWrap(e.target.checked)}
                  className="w-4 h-4 rounded border-[#e8e0d8] text-[#8b7355] focus:ring-[#c4a77d]"
                  aria-label="Add gift wrap"
                />
                <span className="font-medium text-[#2d2a26]">Gift wrap</span>
                <span className="text-sm text-[#6b655d]">+${GIFT_WRAP_COST.toFixed(2)}</span>
              </label>
            </div>

            <div className="bg-white rounded-xl border border-[#e8e0d8] shadow-sm overflow-hidden">
              <div className="px-4 py-3 bg-[#FDECEF]/50 border-b border-[#e8e0d8]">
                <h2 className="font-brand text-lg text-[#2d2a26]">Product Summary</h2>
              </div>
              <ul className="divide-y divide-[#e8e0d8]">
                {cart.map((item) => (
                  <li key={`${item.id}-${item.size}`} className="p-4 flex gap-4 items-center">
                    <div className="relative w-20 h-20 shrink-0 rounded-lg overflow-hidden bg-[#FFE4DC]">
                      <Image src={item.image} alt={item.name} fill className="object-contain object-center p-1" sizes="80px" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-brand text-[#2d2a26]">{item.name}</p>
                      <p className="text-sm text-[#6b655d]">{item.size}</p>
                      {item.limitedStock && (
                        <p className="text-xs text-amber-600 mt-0.5">Limited stock</p>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, -1)}
                        className="w-8 h-8 rounded-full border border-[#e8e0d8] text-[#2d2a26] hover:bg-[#FDECEF] transition-colors"
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span className="w-8 text-center font-medium text-[#2d2a26]">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, 1)}
                        className="w-8 h-8 rounded-full border border-[#e8e0d8] text-[#2d2a26] hover:bg-[#FDECEF] transition-colors"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                    <p className="font-semibold text-[#8b7355] w-20 text-right">${(item.priceNum * item.quantity).toFixed(2)}</p>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="text-sm text-red-600 hover:underline"
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* ——— 4. Personal note (gift wrap is in small box above) ——— */}
            <div className="bg-white rounded-xl border border-[#e8e0d8] shadow-sm p-5">
              <h2 className="font-brand text-lg text-[#2d2a26] mb-4">Gift & Special Options</h2>
              <div>
                <label htmlFor="personal-note" className="block text-sm font-medium text-[#2d2a26] mb-1">
                  Add Personal Note
                </label>
                <textarea
                  id="personal-note"
                  value={personalNote}
                  onChange={(e) => setPersonalNote(e.target.value)}
                  rows={2}
                  placeholder="Optional message for the recipient..."
                  className="w-full px-3 py-2 border border-[#e8e0d8] rounded-lg text-[#2d2a26] placeholder:text-[#9ca3af] focus:outline-none focus:ring-2 focus:ring-[#c4a77d]"
                />
              </div>
            </div>

            {/* ——— 6. Cross-Sell ——— */}
            {crossSellProducts.length > 0 && (
              <div className="bg-white rounded-xl border border-[#e8e0d8] shadow-sm p-5">
                <h2 className="font-brand text-lg text-[#2d2a26] mb-4">You may also like</h2>
                <div className="flex gap-4 overflow-x-auto pb-2">
                  {crossSellProducts.map((p) => (
                    <Link
                      key={p.id}
                      href="/products"
                      className="shrink-0 w-32 group block"
                    >
                      <div className="relative aspect-[3/4] rounded-lg overflow-hidden bg-[#FFE4DC] mb-2">
                        <Image src={p.image} alt={p.name} fill className="object-contain object-center p-2 group-hover:scale-105 transition-transform" sizes="128px" />
                      </div>
                      <p className="font-brand text-sm text-[#2d2a26] group-hover:text-[#8b7355]">{p.name}</p>
                      <p className="text-sm text-[#8b7355] font-semibold">${p.priceNum}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* ——— 2. Pricing + 3 update/remove in list, 5 Trust, 7 CTA, 8 Shipping, 9 Promo ——— */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl border border-[#e8e0d8] shadow-sm p-6 sticky top-24">
              <h2 className="font-brand text-lg text-[#2d2a26] mb-4">Pricing Details</h2>
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between text-[#5c564f]">
                  <dt>Subtotal</dt>
                  <dd>${subtotal.toFixed(2)}</dd>
                </div>
                {promoApplied && (
                  <div className="flex justify-between text-green-600">
                    <dt>Discount (10%)</dt>
                    <dd>-${discount.toFixed(2)}</dd>
                  </div>
                )}
                <div className="flex justify-between text-[#5c564f]">
                  <dt>Shipping</dt>
                  <dd>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</dd>
                </div>
                {giftWrap && (
                  <div className="flex justify-between text-[#5c564f]">
                    <dt>Gift wrap</dt>
                    <dd>${GIFT_WRAP_COST.toFixed(2)}</dd>
                  </div>
                )}
                <div className="flex justify-between text-[#5c564f]">
                  <dt>Tax (est.)</dt>
                  <dd>${tax.toFixed(2)}</dd>
                </div>
                <div className="flex justify-between font-semibold text-[#2d2a26] text-base pt-2 border-t border-[#e8e0d8]">
                  <dt>Total</dt>
                  <dd>${total.toFixed(2)}</dd>
                </div>
              </dl>

              {/* ——— 9. Promo ——— */}
              <div className="mt-5 pt-5 border-t border-[#e8e0d8]">
                <label htmlFor="promo" className="block text-sm font-medium text-[#2d2a26] mb-2">
                  Promo / Coupon code
                </label>
                <div className="flex gap-2">
                  <input
                    id="promo"
                    type="text"
                    value={promoInput}
                    onChange={(e) => { setPromoInput(e.target.value); setPromoError(""); }}
                    placeholder="e.g. AROMEA10"
                    disabled={promoApplied}
                    className="flex-1 px-3 py-2 border border-[#e8e0d8] rounded-lg text-[#2d2a26] disabled:bg-[#f5f5f5] focus:outline-none focus:ring-2 focus:ring-[#c4a77d]"
                  />
                  <button
                    type="button"
                    onClick={applyPromo}
                    disabled={promoApplied}
                    className="px-4 py-2 bg-[#2d2a26] text-[#FDECEF] rounded-lg font-medium text-sm hover:bg-[#3d3a36] disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
                  >
                    Apply
                  </button>
                </div>
                {promoError && <p className="text-red-600 text-xs mt-1">{promoError}</p>}
                {promoApplied && <p className="text-green-600 text-xs mt-1">You save ${discount.toFixed(2)}</p>}
              </div>

              {/* ——— 7. Checkout CTA ——— */}
              <div className="mt-6 flex flex-col gap-3">
                <Link
                  href="/contact"
                  className="block w-full text-center bg-[#2d2a26] text-[#FDECEF] py-3.5 font-semibold rounded-lg hover:bg-[#3d3a36] transition-colors uppercase tracking-wide text-sm"
                >
                  Proceed to Checkout
                </Link>
                <Link href="/products" className="block text-center text-[#8b7355] hover:underline text-sm">
                  Continue Shopping
                </Link>
              </div>

              {/* ——— 8. Shipping & Returns ——— */}
              <p className="mt-5 text-xs text-[#6b655d]">
                Free shipping on orders over ${SHIPPING_THRESHOLD}.{" "}
                <Link href="/contact" className="underline hover:text-[#8b7355]">Easy returns</Link> within 30 days.
              </p>
            </div>

            {/* ——— 5. Urgency / Trust ——— */}
            <div className="bg-white rounded-xl border border-[#e8e0d8] shadow-sm p-5">
              <p className="text-sm text-[#5c564f] mb-2">Estimated delivery: 3–5 business days</p>
              <p className="text-sm text-[#5c564f] mb-4">Authenticity & money-back guarantee</p>
              <div className="flex flex-wrap gap-3 items-center">
                <span className="text-xs text-[#6b655d] font-medium">Secure checkout</span>
                <span className="text-[#6b655d]">SSL</span>
                <span className="text-[#6b655d]">Visa</span>
                <span className="text-[#6b655d]">Mastercard</span>
                <span className="text-[#6b655d]">PayPal</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
