"use client";

import { useEffect, useCallback } from "react";
import Image from "next/image";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, MapPin, Calendar, Tag } from "lucide-react";
import type { GalleryItem } from "@/types";

interface LightboxProps {
  items: GalleryItem[];
  index: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export function Lightbox({ items, index, onClose, onNavigate }: LightboxProps) {
  const item = items[index];

  const next = useCallback(
    () => onNavigate((index + 1) % items.length),
    [index, items.length, onNavigate]
  );
  const prev = useCallback(
    () => onNavigate((index - 1 + items.length) % items.length),
    [index, items.length, onNavigate]
  );

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    }
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, next, prev]);

  if (typeof document === "undefined" || !item) return null;

  return createPortal(
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex flex-col bg-teal/97 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        aria-label={item.title}
      >
        <div className="flex items-center justify-between px-5 py-4 sm:px-8">
          <p className="text-sm font-medium text-cream/70">
            {index + 1} / {items.length}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="flex size-10 items-center justify-center rounded-full text-cream transition-colors hover:bg-cream/10"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative flex flex-1 items-center justify-center px-4 pb-4 sm:px-16">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous image"
            className="absolute left-2 z-10 flex size-11 items-center justify-center rounded-full bg-cream/10 text-cream transition-colors hover:bg-gold hover:text-teal sm:left-6"
          >
            <ChevronLeft className="size-6" aria-hidden="true" />
          </button>

          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25 }}
            className="relative h-full max-h-[70vh] w-full max-w-4xl"
          >
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="90vw"
              className="object-contain"
              priority
            />
          </motion.div>

          <button
            type="button"
            onClick={next}
            aria-label="Next image"
            className="absolute right-2 z-10 flex size-11 items-center justify-center rounded-full bg-cream/10 text-cream transition-colors hover:bg-gold hover:text-teal sm:right-6"
          >
            <ChevronRight className="size-6" aria-hidden="true" />
          </button>
        </div>

        <div className="border-t border-cream/10 px-5 py-5 sm:px-8">
          <h3 className="font-heading text-lg font-bold text-cream">{item.title}</h3>
          <p className="mt-1 max-w-2xl text-sm text-cream/60">{item.description}</p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-cream/50">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="size-3.5 text-gold" aria-hidden="true" />
              {new Date(item.date).toLocaleDateString("en-IN", { month: "long", year: "numeric" })}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3.5 text-gold" aria-hidden="true" />
              {item.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Tag className="size-3.5 text-gold" aria-hidden="true" />
              {item.category}
            </span>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>,
    document.body
  );
}
