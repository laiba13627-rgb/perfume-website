"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

type FloatingButtonProps = {
  href?: string;
  onClick?: () => void;
  label?: string;
  variant?: "back-to-top" | "contact" | "cart";
  className?: string;
};

export default function FloatingButton({
  href,
  onClick,
  label = "Back to top",
  variant = "back-to-top",
  className = "",
}: FloatingButtonProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleClick = () => {
    if (onClick) onClick();
    else if (variant === "back-to-top" && !href) scrollToTop();
  };

  const icon =
    variant === "back-to-top" ? (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
      </svg>
    ) : variant === "cart" ? (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ) : (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    );

  const buttonClass = `fixed bottom-24 right-6 z-[100] w-12 h-12 rounded-full shadow-lg flex items-center justify-center text-white bg-[#2d2a26] hover:bg-[#8b7355] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#8b7355] focus:ring-offset-2 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"} ${className}`;

  if (href && variant !== "back-to-top") {
    return (
      <Link
        href={href}
        className={buttonClass}
        aria-label={label}
        title={label}
      >
        {icon}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={buttonClass}
      aria-label={label}
      title={label}
    >
      {icon}
    </button>
  );
}
