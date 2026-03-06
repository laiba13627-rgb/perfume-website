"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import Loader from "./Loader";

const MIN_LOADING_SECONDS = 2;

export default function NavigationLoader() {
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(false);
  const startedAt = useRef<number | null>(null);

  useEffect(() => {
    if (!isLoading) return;
    const elapsed = startedAt.current ? (Date.now() - startedAt.current) / 1000 : 0;
    const remaining = Math.max(0, MIN_LOADING_SECONDS - elapsed) * 1000;
    const timer = setTimeout(() => {
      setIsLoading(false);
      startedAt.current = null;
    }, remaining);
    return () => clearTimeout(timer);
  }, [pathname, isLoading]);

  useEffect(() => {
    if (isLoading && !startedAt.current) startedAt.current = Date.now();
  }, [isLoading]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest('a[href^="/"]');
      if (anchor && !(anchor as HTMLAnchorElement).target && !(anchor as HTMLAnchorElement).href.startsWith("mailto:")) {
        startedAt.current = Date.now();
        setIsLoading(true);
      }
    };
    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);

  if (!isLoading) return null;

  return <Loader fullPage />;
}
