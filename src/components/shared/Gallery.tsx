"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import siteConfig from "@/config/site-config";

const categories = ["All", "Color", "Styling", "Bridal", "Treatment"];

export default function Gallery({ limit }: { limit?: number }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const allImages = siteConfig.gallery;
  const filtered =
    activeCategory === "All"
      ? allImages
      : allImages.filter((img) => img.category === activeCategory);
  const displayed = limit ? filtered.slice(0, limit) : filtered;

  return (
    <div>
      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              activeCategory === cat
                ? "bg-gradient-to-r from-[#B76E79] to-[#8E4585] text-[#FFF8F0] shadow-[0_0_20px_rgba(183,110,121,0.4)]"
                : "glass text-white/60 hover:text-white border border-white/10 hover:border-white/20"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <AnimatePresence mode="popLayout">
          {displayed.map((image, i) => (
            <motion.div
              key={image.src}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className={`relative overflow-hidden rounded-2xl cursor-pointer group ${
                i % 5 === 0 ? "row-span-2" : ""
              }`}
              style={{ aspectRatio: i % 5 === 0 ? "3/4" : "4/3" }}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />

              {/* Overlay */}
              <div
                className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-300 ${
                  hoveredIndex === i ? "opacity-100" : "opacity-0"
                }`}
              />

              {/* Category tag */}
              <div
                className={`absolute bottom-3 left-3 right-3 transition-all duration-300 ${
                  hoveredIndex === i ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
              >
                <span className="inline-block px-3 py-1 text-xs font-semibold text-[#B76E79] bg-black/50 backdrop-blur-sm border border-[#B76E79]/30 rounded-full">
                  {image.category}
                </span>
                <p className="text-white/80 text-xs mt-1 truncate">{image.alt}</p>
              </div>

              {/* Hover border */}
              <div
                className={`absolute inset-0 rounded-2xl border-2 transition-all duration-300 pointer-events-none ${
                  hoveredIndex === i
                    ? "border-[#B76E79]/60 shadow-[inset_0_0_20px_rgba(183,110,121,0.1)]"
                    : "border-transparent"
                }`}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
