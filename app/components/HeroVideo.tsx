"use client";

import { useEffect, useState } from "react";

export default function HeroVideo() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }
    const timer = setTimeout(() => setVisible(true), 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <video
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      className="absolute inset-0 w-full h-full object-cover"
      style={{
        opacity: visible ? 1 : 0,
        transition: "opacity 1500ms ease-out",
      }}
    >
      <source src="/videos/hero.mp4" type="video/mp4" />
    </video>
  );
}
