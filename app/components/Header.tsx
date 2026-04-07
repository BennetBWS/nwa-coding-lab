"use client";

import Link from "next/link";
import { useEffect, useState, useCallback } from "react";

const NAV_ITEMS = [
  { href: "/#categories", label: "Categories" },
  { href: "/#challenges", label: "Challenges" },
  { href: "https://github.com", label: "GitHub", external: true },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // ESC key
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  // Body scroll lock
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const textColor = scrolled ? "text-text" : "text-white";
  const mutedColor = scrolled ? "text-muted hover:text-text" : "text-white/60 hover:text-white";

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ease-out ${
          scrolled
            ? "bg-bg/80 backdrop-blur-xl border-b border-line"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="container-app flex items-center justify-between h-12">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-2.5">
            <span
              className={`font-bold text-sm tracking-tight-apple transition-colors ${
                scrolled
                  ? "text-text group-hover:text-accent"
                  : "text-white group-hover:text-white/70"
              }`}
            >
              NWA Coding Lab
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8 text-xs">
            {NAV_ITEMS.map((item) =>
              item.external ? (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`transition-colors ${mutedColor}`}
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`transition-colors ${mutedColor}`}
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          {/* Hamburger button (mobile) */}
          <button
            className="md:hidden relative w-9 h-9 flex items-center justify-center"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "メニューを閉じる" : "メニューを開く"}
          >
            <div className="w-6 h-4 relative">
              <span
                className={`absolute left-0 w-full h-0.5 rounded-full transition-all duration-300 ease-out ${
                  isOpen
                    ? `rotate-45 top-[7px] ${scrolled ? "bg-text" : "bg-white"}`
                    : `top-0 ${scrolled ? "bg-text" : "bg-white"}`
                }`}
              />
              <span
                className={`absolute left-0 top-[7px] w-full h-0.5 rounded-full transition-all duration-300 ease-out ${
                  scrolled ? "bg-text" : "bg-white"
                } ${isOpen ? "opacity-0" : "opacity-100"}`}
              />
              <span
                className={`absolute left-0 w-full h-0.5 rounded-full transition-all duration-300 ease-out ${
                  isOpen
                    ? `-rotate-45 top-[7px] ${scrolled ? "bg-text" : "bg-white"}`
                    : `top-[14px] ${scrolled ? "bg-text" : "bg-white"}`
                }`}
              />
            </div>
          </button>
        </div>
      </header>

      {/* Fullscreen mobile menu */}
      <div
        data-state={isOpen ? "open" : "closed"}
        className={`fixed inset-0 z-[60] flex flex-col items-center justify-center transition-all duration-400 ease-out ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        } bg-bg/95 backdrop-blur-xl`}
      >
        {/* Close button */}
        <button
          className="absolute top-3 right-4 w-9 h-9 flex items-center justify-center"
          onClick={close}
          aria-label="メニューを閉じる"
        >
          <div className="w-6 h-4 relative">
            <span className="absolute left-0 top-[7px] w-full h-0.5 rounded-full bg-text rotate-45" />
            <span className="absolute left-0 top-[7px] w-full h-0.5 rounded-full bg-text -rotate-45" />
          </div>
        </button>

        {/* Menu items */}
        <nav className="flex flex-col items-center gap-8">
          {NAV_ITEMS.map((item, i) => {
            const inner = (
              <span
                className={`text-3xl font-bold tracking-tight-apple text-text hover:text-accent transition-all duration-500 inline-block ${
                  isOpen
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-5"
                }`}
                style={{
                  transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
                  transitionDelay: isOpen ? `${i * 80}ms` : "0ms",
                }}
              >
                {item.label}
              </span>
            );

            return item.external ? (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={close}
              >
                {inner}
              </a>
            ) : (
              <Link key={item.label} href={item.href} onClick={close}>
                {inner}
              </Link>
            );
          })}
        </nav>
      </div>
    </>
  );
}
