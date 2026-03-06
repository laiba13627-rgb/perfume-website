"use client";

import { useState, FormEvent } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [sliderValue, setSliderValue] = useState(5);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    // Simulate send; replace with real API/action later
    setTimeout(() => {
      setStatus("sent");
    }, 800);
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-[#2d2a26] mb-1.5">
          Name
        </label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6b655d]">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </span>
          <input
            type="text"
            id="name"
            name="name"
            required
            className="w-full pl-10 pr-4 py-3 border border-[#e0e0e0] rounded-lg bg-white text-[#2d2a26] focus:outline-none focus:ring-2 focus:ring-[#0d9488] focus:border-transparent"
            placeholder="Your name"
          />
        </div>
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-[#2d2a26] mb-1.5">
          Email
        </label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6b655d]">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </span>
          <input
            type="email"
            id="email"
            name="email"
            required
            className="w-full pl-10 pr-4 py-3 border border-[#e0e0e0] rounded-lg bg-white text-[#2d2a26] focus:outline-none focus:ring-2 focus:ring-[#0d9488] focus:border-transparent"
            placeholder="you@example.com"
          />
        </div>
      </div>
      <div>
        <label htmlFor="inquiry" className="block text-sm font-medium text-[#2d2a26] mb-1.5">
          Inquiry type
        </label>
        <select
          id="inquiry"
          name="inquiry"
          className="w-full px-4 py-3 border border-[#e0e0e0] rounded-lg bg-white text-[#2d2a26] focus:outline-none focus:ring-2 focus:ring-[#0d9488] focus:border-transparent"
        >
          <option value="">Select...</option>
          <option value="general">General inquiry</option>
          <option value="order">Order support</option>
          <option value="product">Product question</option>
          <option value="feedback">Feedback</option>
          <option value="other">Other</option>
        </select>
      </div>
      <div>
        <label htmlFor="contact-date" className="block text-sm font-medium text-[#2d2a26] mb-1.5">
          Preferred contact date
        </label>
        <input
          type="date"
          id="contact-date"
          name="contactDate"
          className="w-full px-4 py-3 border border-[#e0e0e0] rounded-lg bg-white text-[#2d2a26] focus:outline-none focus:ring-2 focus:ring-[#0d9488] focus:border-transparent"
        />
      </div>
      <div>
        <label htmlFor="recommend" className="block text-sm font-medium text-[#2d2a26] mb-1.5">
          How likely to recommend us? <span className="text-[#6b655d] font-normal">({sliderValue}/10)</span>
        </label>
        <input
          type="range"
          id="recommend"
          name="recommend"
          min={1}
          max={10}
          value={sliderValue}
          onChange={(e) => setSliderValue(Number(e.target.value))}
          className="w-full h-2 rounded-full bg-[#e0e0e0] accent-[#0d9488] cursor-pointer"
        />
      </div>
      <div>
        <label htmlFor="password" className="block text-sm font-medium text-[#2d2a26] mb-1.5">
          Password
        </label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6b655d]">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </span>
          <input
            type="password"
            id="password"
            name="password"
            required
            className="w-full pl-10 pr-4 py-3 border border-[#e0e0e0] rounded-lg bg-white text-[#2d2a26] focus:outline-none focus:ring-2 focus:ring-[#0d9488] focus:border-transparent"
            placeholder="Your password"
            autoComplete="current-password"
          />
        </div>
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-[#2d2a26] mb-1.5">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          className="w-full px-4 py-3 border border-[#e0e0e0] rounded-lg bg-white text-[#2d2a26] focus:outline-none focus:ring-2 focus:ring-[#0d9488] focus:border-transparent resize-none"
          placeholder="Your message..."
        />
      </div>
      {status === "sent" && (
        <p className="text-[#0d9488] font-medium text-sm">Thank you! Your message has been sent.</p>
      )}
      {status === "error" && (
        <p className="text-red-600 font-medium text-sm">Something went wrong. Please try again.</p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full bg-[#0d9488] hover:bg-[#0f766e] disabled:opacity-70 disabled:cursor-not-allowed text-white py-3.5 font-semibold rounded-lg transition-colors"
      >
        {status === "sending" ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
