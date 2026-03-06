"use client";

import { ReactNode, useState } from "react";

type TooltipProps = {
  content: string;
  children: ReactNode;
  position?: "top" | "bottom" | "left" | "right";
  className?: string;
};

const positionClasses = {
  top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
  bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
  left: "right-full top-1/2 -translate-y-1/2 mr-2",
  right: "left-full top-1/2 -translate-y-1/2 ml-2",
};

export default function Tooltip({ content, children, position = "top", className = "" }: TooltipProps) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div
      className={`relative inline-flex overflow-visible ${className}`}
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      {children}
      <span
        role="tooltip"
        aria-hidden={!isVisible}
        className={`absolute z-[9999] px-3 py-2 text-sm font-semibold text-white bg-[#2d2a26] rounded-lg shadow-2xl border border-[#3d3a36] whitespace-nowrap pointer-events-none transition-opacity duration-200 ${positionClasses[position]} ${isVisible ? "opacity-100" : "opacity-0"}`}
      >
        {content}
      </span>
    </div>
  );
}
