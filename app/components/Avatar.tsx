"use client";

import Image from "next/image";
import Link from "next/link";

type AvatarProps = {
  src?: string | null;
  alt?: string;
  name?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
  href?: string;
};

const sizeMap = { sm: 32, md: 40, lg: 48 };
const sizeClasses = {
  sm: "w-8 h-8 text-xs",
  md: "w-10 h-10 text-sm",
  lg: "w-12 h-12 text-base",
};

function ProfileIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
    </svg>
  );
}

export default function Avatar({ src, alt = "Profile", name, size = "md", className = "", href }: AvatarProps) {
  const sizeClass = sizeClasses[size];
  const px = sizeMap[size];
  const showPicture = Boolean(src);

  const content = (
    <span
      className={`inline-flex items-center justify-center rounded-full bg-[#e8a0ac]/30 dark:bg-[#FF9A8B]/30 text-[#2d2a26] dark:text-[#FFE5D9] shrink-0 overflow-hidden ${sizeClass} ${className}`}
      aria-hidden
    >
      {showPicture ? (
        <Image src={src!} alt={alt} width={px} height={px} className="w-full h-full object-cover rounded-full" />
      ) : (
        <ProfileIcon className="w-1/2 h-1/2 text-[#8b7355] dark:text-[#FFE5D9]" />
      )}
    </span>
  );

  if (href) {
    return (
      <Link href={href} className="flex items-center gap-2 hover:opacity-90 transition-opacity" aria-label="Profile">
        {content}
      </Link>
    );
  }

  return content;
}
