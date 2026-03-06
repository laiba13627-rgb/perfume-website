"use client";

import { ReactNode, useEffect, useCallback } from "react";

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  className?: string;
};

export default function Modal({ isOpen, onClose, title, children, className = "" }: ModalProps) {
  const handleEscape = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen, handleEscape]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      aria-modal="true"
      role="dialog"
      aria-labelledby={title ? "modal-title" : undefined}
    >
      {/* Backdrop */}
      <button
        type="button"
        onClick={onClose}
        className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
        aria-label="Close modal"
      />
      {/* Content */}
      <div
        className={`relative w-full max-w-md rounded-2xl bg-[#FDECEF] dark:bg-[#352222] dark:border-[#5a3838] border border-[#e8c0c8] shadow-2xl ${className}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b border-[#e8c0c8] dark:border-[#5a3838]">
          {title && (
            <h2 id="modal-title" className="font-brand text-xl text-[#2d2a26] dark:text-[#FFF8F5]">
              {title}
            </h2>
          )}
          <button
            type="button"
            onClick={onClose}
            className="ml-auto p-2 rounded-full text-[#5c564f] dark:text-[#d4a88a] hover:bg-[#e8a0ac]/20 dark:hover:bg-[#FF9A8B]/25 hover:text-[#2d2a26] dark:hover:text-[#FFE5D9] transition-colors"
            aria-label="Close"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="p-4 text-[#5c564f] dark:text-[#d4a88a]">{children}</div>
      </div>
    </div>
  );
}
