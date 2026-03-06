"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Accordion from "../components/Accordion";
import ProgressBar from "../components/ProgressBar";
import Modal from "../components/Modal";

export default function AboutPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FDE8E9] dark:bg-[#241616]">
      <section className="max-w-5xl mx-auto px-6 py-16 md:py-24">
        <h1 className="font-brand text-4xl md:text-5xl text-[#2d2a26] dark:text-[#FFF8F5] mb-12 text-center">About Aromea</h1>

        {/* Brand Story (left) + Image (right) */}
        <div className="flex flex-col md:flex-row gap-10 md:gap-12 items-stretch mb-16">
          <div className="flex-1 flex flex-col justify-center">
            <h2 className="font-brand text-2xl md:text-3xl text-[#2d2a26] dark:text-[#FFF8F5] mb-6">Brand Story / Origin</h2>
            <div className="space-y-5 text-[#5c564f] dark:text-[#d4a88a] leading-relaxed">
              <p>
                Aromea was born from a deep love of travel, nature, and the way fragrances can capture a moment forever. Our founder spent years discovering scents in flower markets, spice routes, and quiet gardens — and wanted to turn that passion into something you could wear.
              </p>
              <p>
                The brand started in a small studio with a single idea: create perfumes that feel personal, not generic. Every bottle tells a unique journey — from the first sketch of notes to the final blend. We believe in elegance that feels effortless and in scents that become part of who you are.
              </p>
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="mt-4 text-sm font-semibold text-[#8b7355] dark:text-[#d4a88a] hover:text-[#2d2a26] dark:hover:text-[#FF9A8B] underline underline-offset-2 transition-colors"
              >
                Read our full story
              </button>
            </div>
          </div>
          <div className="flex-1 relative min-h-[320px] md:min-h-[400px] rounded-xl overflow-hidden bg-[#FFE4DC] pink-perfume-image">
            <Image
              src="/about-hero.png"
              alt="Aromea — Divine fragrance with nature's touch"
              fill
              className="object-contain object-center"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>
        </div>

        {/* Optional: Timeline / Story infographic */}
        <div className="mb-16">
          <h2 className="font-brand text-xl md:text-2xl text-[#2d2a26] dark:text-[#FFF8F5] mb-6 text-center">Our Journey: From Idea to Fragrance</h2>
          <div className="flex flex-col sm:flex-row justify-between gap-6 max-w-3xl mx-auto">
            <div className="flex-1 text-center p-4 rounded-xl bg-[#FFE4DC]/60 dark:bg-[#352222] border border-[#e8c0c8] dark:border-[#5a3838]">
              <span className="text-2xl font-brand text-[#8b7355] dark:text-[#FF9A8B] block mb-2">1</span>
              <p className="text-sm font-semibold text-[#2d2a26] dark:text-[#FFE5D9]">Inspiration</p>
              <p className="text-xs text-[#5c564f] dark:text-[#d4a88a] mt-1">Travel, nature, raw materials</p>
            </div>
            <div className="flex-1 text-center p-4 rounded-xl bg-[#FFE4DC]/60 dark:bg-[#352222] border border-[#e8c0c8] dark:border-[#5a3838]">
              <span className="text-2xl font-brand text-[#8b7355] dark:text-[#FF9A8B] block mb-2">2</span>
              <p className="text-sm font-semibold text-[#2d2a26] dark:text-[#FFE5D9]">Creation</p>
              <p className="text-xs text-[#5c564f] dark:text-[#d4a88a] mt-1">Master perfumers blend the notes</p>
            </div>
            <div className="flex-1 text-center p-4 rounded-xl bg-[#FFE4DC]/60 dark:bg-[#352222] border border-[#e8c0c8] dark:border-[#5a3838]">
              <span className="text-2xl font-brand text-[#8b7355] dark:text-[#FF9A8B] block mb-2">3</span>
              <p className="text-sm font-semibold text-[#2d2a26] dark:text-[#FFE5D9]">Fragrance</p>
              <p className="text-xs text-[#5c564f] dark:text-[#d4a88a] mt-1">Your signature scent, in bottle</p>
            </div>
          </div>
        </div>

        {/* Progress bars — Our commitment */}
        <div className="mb-16 max-w-2xl mx-auto">
          <h2 className="font-brand text-xl md:text-2xl text-[#2d2a26] dark:text-[#FFF8F5] mb-6 text-center">Our Commitment</h2>
          <div className="space-y-6 rounded-xl border border-[#e8c0c8] dark:border-[#5a3838] bg-white/60 dark:bg-[#352222] p-6">
            <ProgressBar label="Quality ingredients" value={98} />
            <ProgressBar label="Customer satisfaction" value={95} />
            <ProgressBar label="Eco-conscious packaging" value={85} />
          </div>
        </div>

        {/* Accordion: How to wear perfume */}
        <div className="mb-16 max-w-2xl mx-auto">
          <h2 className="font-brand text-xl md:text-2xl text-[#2d2a26] dark:text-[#FFF8F5] mb-6 text-center">How to Wear Perfume for Best Effect</h2>
          <Accordion
            items={[
              {
                title: "Apply to pulse points",
                content: "Apply fragrance to wrists, neck, and behind ears — where skin is warm. This helps the scent develop and last longer throughout the day.",
                defaultOpen: true,
              },
              {
                title: "Don’t rub wrists together",
                content: "Let the scent dry naturally after spraying. Rubbing wrists together can break down the top notes and shorten how long the fragrance lasts.",
              },
              {
                title: "Layer with moisturizer",
                content: "On dry skin, layer with an unscented moisturizer first. Hydrated skin holds fragrance better and can make your scent last longer.",
              },
              {
                title: "Store bottles properly",
                content: "Keep bottles away from heat and direct light. A cool, dry place like a drawer or cabinet helps preserve the fragrance for years.",
              },
            ]}
          />
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/products"
            className="inline-block bg-[#2d2a26] dark:bg-[#FFE5D9] text-[#FDECEF] dark:text-[#241616] px-8 py-4 font-bold uppercase text-sm tracking-wide rounded-lg hover:bg-[#3d3a36] dark:hover:bg-[#FF9A8B] transition-colors"
          >
            Explore Our Collection
          </Link>
        </div>
      </section>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Our Full Story"
      >
        <div className="space-y-4 text-sm leading-relaxed dark:text-[#d4a88a]">
          <p>
            Aromea was born from a deep love of travel, nature, and the way fragrances can capture a moment forever. Our founder spent years discovering scents in flower markets, spice routes, and quiet gardens — and wanted to turn that passion into something you could wear.
          </p>
          <p>
            The brand started in a small studio with a single idea: create perfumes that feel personal, not generic. Every bottle tells a unique journey — from the first sketch of notes to the final blend.
          </p>
          <p>
            We believe in elegance that feels effortless and in scents that become part of who you are. Thank you for being part of the Aromea story.
          </p>
        </div>
      </Modal>
    </div>
  );
}
