"use client";

import { useState, ReactNode } from "react";

export type AccordionItemProps = {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
};

function AccordionItem({ title, children, defaultOpen = false }: AccordionItemProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-[#e8c0c8] dark:border-[#5a3838] last:border-b-0 bg-[#FDECEF]/80 dark:bg-[#3d2626]/90">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between gap-3 py-4 px-1 text-left font-semibold text-[#2d2a26] dark:text-[#FFF8F5] hover:text-[#8b7355] dark:hover:text-[#FF9A8B] transition-colors focus:outline-none focus:ring-2 focus:ring-[#8b7355] dark:focus:ring-[#FF9A8B] focus:ring-offset-2 rounded"
        aria-expanded={isOpen}
        aria-controls={`accordion-content-${title.replace(/\s+/g, "-").toLowerCase()}`}
        id={`accordion-trigger-${title.replace(/\s+/g, "-").toLowerCase()}`}
      >
        <span className="text-[#2d2a26] dark:text-[#FFF8F5]">{title}</span>
        <span
          className={`shrink-0 w-7 h-7 flex items-center justify-center rounded-full bg-[#e8a0ac]/40 dark:bg-[#FF9A8B]/30 text-[#8b7355] dark:text-[#FF9A8B] border border-[#e8c0c8] dark:border-[#5a3838] transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          aria-hidden
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </button>
      <div
        id={`accordion-content-${title.replace(/\s+/g, "-").toLowerCase()}`}
        role="region"
        aria-labelledby={`accordion-trigger-${title.replace(/\s+/g, "-").toLowerCase()}`}
        className={`grid transition-[grid-template-rows] duration-200 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="overflow-hidden">
          <div className="pb-4 px-1 text-sm text-[#2d2a26]/90 dark:text-[#d4a88a] leading-relaxed">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

type AccordionProps = {
  items: Array<{ title: string; content: ReactNode; defaultOpen?: boolean }>;
  className?: string;
};

export default function Accordion({ items, className = "" }: AccordionProps) {
  return (
    <div className={`rounded-xl border-2 border-[#e8c0c8] dark:border-[#5a3838] bg-[#FDECEF] dark:bg-[#352222] shadow-md overflow-visible ${className}`}>
      {items.map((item) => (
        <AccordionItem key={item.title} title={item.title} defaultOpen={item.defaultOpen}>
          {item.content}
        </AccordionItem>
      ))}
    </div>
  );
}
