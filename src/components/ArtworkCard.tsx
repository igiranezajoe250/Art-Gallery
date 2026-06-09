"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import type { Artwork } from "@/data/artworks";

export function ArtworkCard({ artwork }: { artwork: Artwork }) {
  const { addToCart } = useCart();

  return (
    <div className="masonry-item reveal">
      <div className="group relative">
        <Link href={`/artwork/${artwork.id}`} className="block overflow-hidden">
          <Image
            src={artwork.image}
            alt={artwork.title}
            width={600}
            height={800}
            className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />

          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-500 flex items-end">
            <div className="w-full p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
              <button
                onClick={(e) => {
                  e.preventDefault();
                  addToCart(artwork);
                }}
                className="w-full py-2.5 text-[11px] tracking-[0.2em] uppercase text-white border border-white/40 hover:bg-white hover:text-black transition-all duration-300 cursor-pointer"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </Link>

        <div className="mt-3 space-y-0.5">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-foreground text-[13px] font-light">
              {artwork.title}
            </h3>
            <span className="text-subtle text-[12px] font-light whitespace-nowrap">
              ${artwork.price.toLocaleString()}
            </span>
          </div>
          <p className="text-muted text-[11px] tracking-wide">
            {artwork.category}
          </p>
          <p className="text-muted text-[11px] tracking-wide">
            {artwork.medium}
          </p>
          <p className="text-muted text-[11px]">{artwork.year}</p>
        </div>
      </div>
    </div>
  );
}
