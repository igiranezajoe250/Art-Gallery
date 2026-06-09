"use client";

import { useState } from "react";
import { artworks, categories } from "@/data/artworks";
import { ArtworkCard } from "./ArtworkCard";
import { useReveal } from "@/hooks/useReveal";

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const containerRef = useReveal();

  const filtered =
    activeCategory === "All"
      ? artworks
      : artworks.filter((a) => a.category === activeCategory);

  return (
    <section ref={containerRef}>
      <div className="flex flex-wrap gap-3 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-1.5 text-[11px] tracking-[0.15em] uppercase transition-all duration-300 cursor-pointer ${
              activeCategory === cat
                ? "text-foreground border-b border-foreground"
                : "text-muted hover:text-foreground"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="masonry stagger">
        {filtered.map((artwork) => (
          <ArtworkCard key={artwork.id} artwork={artwork} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-muted text-sm text-center py-24 tracking-wide">
          No artworks found in this category.
        </p>
      )}
    </section>
  );
}
