"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const phrases = [
  "campaign visuals",
  "brand experiences",
  "digital creative",
  "packaging",
  "social content"
];

export function RotatingPhrase() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % phrases.length);
    }, 3200);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <span className="relative mt-1 block min-h-[2.06em] max-w-[6.2ch] align-baseline text-[#8080C0] sm:mt-0 sm:inline-flex sm:min-h-[1.08em] sm:min-w-[12ch] sm:max-w-none lg:min-w-[12.5ch]">
      <AnimatePresence mode="wait">
        <motion.span
          key={phrases[activeIndex]}
          className="absolute left-0 top-0 whitespace-normal break-normal sm:whitespace-nowrap"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -18 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          {phrases[activeIndex]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
