"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import Avatar from "./Avatar";
import Tooltip from "./Tooltip";
import Modal from "./Modal";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
  { href: "/cart", label: "Cart" },
  { href: "/blogs", label: "Blogs" },
];

const PROFILE_STORAGE_KEY = "aromea_profile";

export default function Header() {
  const pathname = usePathname();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    password: "",
  });
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const saved = localStorage.getItem(PROFILE_STORAGE_KEY);
      if (saved) {
        const data = JSON.parse(saved);
        setProfile((p) => ({ ...p, ...data, password: "" }));
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    if (isModalOpen) setSaveMessage(null);
  }, [isModalOpen]);

  const handleProfileChange = (field: keyof typeof profile) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setProfile((p) => ({ ...p, [field]: e.target.value }));
  };

  const handleSaveProfile = () => {
    const toSave = { name: profile.name, email: profile.email, phone: profile.phone, address: profile.address };
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(toSave));
      setSaveMessage("Profile saved.");
      setProfile((p) => ({ ...p, password: "" }));
    } catch {
      setSaveMessage("Could not save.");
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#FDE8E9]/95 dark:bg-[#241616]/97 dark:border-[#5a3838] backdrop-blur-sm border-b border-[#e8c0c8] overflow-visible">
      <div className="max-w-6xl mx-auto px-4 py-4 overflow-visible">
        <div className="flex items-center justify-between gap-4 overflow-visible">
          <Link href="/" className="flex items-center gap-1.5 shrink-0">
            <Image
              src="/logo.png"
              alt="Aromea"
              width={72}
              height={72}
              className="object-contain border-0 outline-none"
            />
            <span className="font-brand text-2xl md:text-3xl font-normal tracking-tight text-[#2d2a26] dark:text-[#FFF8F5]">
              AROMEA
            </span>
          </Link>

          <nav className="flex items-center justify-end gap-3 sm:gap-4 md:gap-6 flex-wrap overflow-visible">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-xs sm:text-sm font-medium tracking-wide uppercase whitespace-nowrap transition-colors ${
                    isActive ? "text-[#8b7355] border-b-2 border-[#8b7355] pb-0.5" : "text-[#2d2a26] dark:text-[#FFE5D9] hover:text-[#8b7355] dark:hover:text-[#FF9A8B]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Tooltip content="Profile & Contact" position="top">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="hidden sm:flex ml-1 focus:outline-none focus:ring-2 focus:ring-[#8b7355] focus:ring-offset-2 rounded-full"
                aria-label="Open profile"
              >
                <Avatar size="sm" />
              </button>
            </Tooltip>
          </nav>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Profile & Contact">
        <div className="space-y-4">
          <p className="text-sm text-[#5c564f] dark:text-[#d4a88a] mb-4">
            Manage your account details. Your information is kept private and secure.
          </p>
          <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); handleSaveProfile(); }}>
            <div>
              <label htmlFor="profile-name" className="block text-xs font-semibold text-[#2d2a26] dark:text-[#FFE5D9] uppercase tracking-wide mb-1">
                Name
              </label>
              <input
                id="profile-name"
                type="text"
                placeholder="Your name"
                value={profile.name}
                onChange={handleProfileChange("name")}
                className="w-full px-3 py-2 text-sm border border-[#e8c0c8] dark:border-[#5a3838] rounded-lg bg-white dark:bg-[#352222] text-[#2d2a26] dark:text-[#FFE5D9] placeholder:text-[#5c564f]/70 dark:placeholder:text-[#d4a88a]/80 focus:outline-none focus:ring-2 focus:ring-[#8b7355] focus:border-transparent"
              />
            </div>
            <div>
              <label htmlFor="profile-email" className="block text-xs font-semibold text-[#2d2a26] dark:text-[#FFE5D9] uppercase tracking-wide mb-1">
                Email
              </label>
              <input
                id="profile-email"
                type="email"
                placeholder="you@example.com"
                value={profile.email}
                onChange={handleProfileChange("email")}
                className="w-full px-3 py-2 text-sm border border-[#e8c0c8] dark:border-[#5a3838] rounded-lg bg-white dark:bg-[#352222] text-[#2d2a26] dark:text-[#FFE5D9] placeholder:text-[#5c564f]/70 dark:placeholder:text-[#d4a88a]/80 focus:outline-none focus:ring-2 focus:ring-[#8b7355] focus:border-transparent"
              />
            </div>
            <div>
              <label htmlFor="profile-phone" className="block text-xs font-semibold text-[#2d2a26] dark:text-[#FFE5D9] uppercase tracking-wide mb-1">
                Phone
              </label>
              <input
                id="profile-phone"
                type="tel"
                placeholder="+1 (234) 567-890"
                value={profile.phone}
                onChange={handleProfileChange("phone")}
                className="w-full px-3 py-2 text-sm border border-[#e8c0c8] dark:border-[#5a3838] rounded-lg bg-white dark:bg-[#352222] text-[#2d2a26] dark:text-[#FFE5D9] placeholder:text-[#5c564f]/70 dark:placeholder:text-[#d4a88a]/80 focus:outline-none focus:ring-2 focus:ring-[#8b7355] focus:border-transparent"
              />
            </div>
            <div>
              <label htmlFor="profile-address" className="block text-xs font-semibold text-[#2d2a26] dark:text-[#FFE5D9] uppercase tracking-wide mb-1">
                Address
              </label>
              <textarea
                id="profile-address"
                rows={2}
                placeholder="Street, city, postal code"
                value={profile.address}
                onChange={handleProfileChange("address")}
                className="w-full px-3 py-2 text-sm border border-[#e8c0c8] dark:border-[#5a3838] rounded-lg bg-white dark:bg-[#352222] text-[#2d2a26] dark:text-[#FFE5D9] placeholder:text-[#5c564f]/70 dark:placeholder:text-[#d4a88a]/80 focus:outline-none focus:ring-2 focus:ring-[#8b7355] focus:border-transparent resize-none"
              />
            </div>
            <div>
              <label htmlFor="profile-password" className="block text-xs font-semibold text-[#2d2a26] dark:text-[#FFE5D9] uppercase tracking-wide mb-1">
                Password
              </label>
              <input
                id="profile-password"
                type="password"
                placeholder="••••••••"
                value={profile.password}
                onChange={handleProfileChange("password")}
                className="w-full px-3 py-2 text-sm border border-[#e8c0c8] dark:border-[#5a3838] rounded-lg bg-white dark:bg-[#352222] text-[#2d2a26] dark:text-[#FFE5D9] placeholder:text-[#5c564f]/70 dark:placeholder:text-[#d4a88a]/80 focus:outline-none focus:ring-2 focus:ring-[#8b7355] focus:border-transparent"
              />
              <p className="text-xs text-[#5c564f] dark:text-[#d4a88a] mt-1">Leave blank to keep current password.</p>
            </div>
          </form>
          {saveMessage && <p className="text-sm font-medium text-[#8b7355] dark:text-[#FF9A8B]">{saveMessage}</p>}
          <div className="flex flex-col gap-2 pt-2">
            <button
              type="button"
              onClick={handleSaveProfile}
              className="w-full px-4 py-3 text-sm font-semibold bg-[#2d2a26] dark:bg-[#FFE5D9] text-[#FDECEF] dark:text-[#2d1f24] rounded-lg hover:bg-[#3d3a36] dark:hover:bg-[#FF9A8B] dark:hover:text-[#241616] transition-colors"
            >
              Save profile
            </button>
            <Link
              href="/contact"
              onClick={() => setIsModalOpen(false)}
              className="inline-block w-full text-center px-4 py-2.5 text-sm font-medium text-[#8b7355] dark:text-[#FF9A8B] hover:text-[#2d2a26] dark:hover:text-[#FFE5D9] transition-colors"
            >
              Go to Contact
            </Link>
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 text-sm text-[#5c564f] dark:text-[#d4a88a] hover:text-[#2d2a26] dark:hover:text-[#FFE5D9]"
            >
              Close
            </button>
          </div>
        </div>
      </Modal>
    </header>
  );
}
