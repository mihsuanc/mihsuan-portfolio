"use client";

import { motion } from "framer-motion";

export function ScrollCue() {
  return (
    <motion.p
      className="mx-auto mt-10 text-center text-sm uppercase tracking-[0.18em] text-ink/60"
      animate={{ y: [0, 10, 0] }}
      transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
    >
      Selected projects ↓
    </motion.p>
  );
}
