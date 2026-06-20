"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import type { CSSProperties } from "react";

type LightboxImageProps = {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  fill?: boolean;
  height?: number;
  priority?: boolean;
  sizes?: string;
  style?: CSSProperties;
  width?: number;
};

export function LightboxImage({
  src,
  alt,
  className,
  containerClassName,
  fill,
  height,
  priority,
  sizes,
  style,
  width
}: LightboxImageProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setIsZoomed(false);
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        aria-label={`View ${alt}`}
        className={`${containerClassName ?? ""} block cursor-zoom-in border-0 p-0 text-left`}
        style={style}
        onClick={() => setIsOpen(true)}
      >
        {fill ? (
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            unoptimized
            sizes={sizes}
            className={className}
          />
        ) : (
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            priority={priority}
            unoptimized
            sizes={sizes}
            className={className}
          />
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-50 bg-ink/90 p-4 sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            role="dialog"
            aria-modal="true"
            aria-label={alt}
            onClick={() => setIsOpen(false)}
          >
            <div className="absolute left-5 top-5 z-10 flex items-center gap-2 rounded-full border border-white/20 bg-white/10 p-1 text-sm text-white backdrop-blur">
              <button
                type="button"
                aria-label="View image at fit size"
                className={`rounded-full px-3 py-2 transition ${
                  isZoomed ? "hover:bg-white/10" : "bg-lavender text-ink"
                }`}
                onClick={(event) => {
                  event.stopPropagation();
                  setIsZoomed(false);
                }}
              >
                1x
              </button>
              <button
                type="button"
                aria-label="View image at two times size"
                className={`rounded-full px-3 py-2 transition ${
                  isZoomed ? "bg-lavender text-ink" : "hover:bg-white/10"
                }`}
                onClick={(event) => {
                  event.stopPropagation();
                  setIsZoomed(true);
                }}
              >
                2x
              </button>
            </div>
            <button
              type="button"
              aria-label="Close image preview"
              className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-2xl leading-none text-white transition hover:bg-lavender hover:text-ink"
              onClick={() => setIsOpen(false)}
            >
              ×
            </button>
            <motion.div
              className="h-full w-full overflow-auto overscroll-contain pt-14 sm:pt-12"
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              onClick={(event) => event.stopPropagation()}
            >
              <div
                className={`relative transition-[height,width] duration-300 ease-out ${
                  isZoomed ? "h-[200%] w-[200%]" : "h-full w-full"
                }`}
              >
                <Image src={src} alt={alt} fill unoptimized sizes="100vw" className="object-contain" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
