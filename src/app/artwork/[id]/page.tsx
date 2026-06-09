"use client";

import { use } from "react";
import Image from "next/image";
import Link from "next/link";
import { artworks } from "@/data/artworks";
import { useCart } from "@/context/CartContext";

export default function ArtworkPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const artwork = artworks.find((a) => a.id === id);
  const { addToCart } = useCart();

  if (!artwork) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-foreground text-lg font-light mb-4">Artwork not found</h1>
          <Link href="/" className="text-muted text-xs tracking-wider uppercase hover:text-foreground transition-colors">
            Back to Gallery
          </Link>
        </div>
      </div>
    );
  }

  const related = artworks
    .filter((a) => a.category === artwork.category && a.id !== artwork.id)
    .slice(0, 3);

  return (
    <div className="page-in min-h-screen pt-24 sm:pt-28">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-muted text-[11px] tracking-[0.15em] uppercase hover:text-foreground transition-colors mb-10"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
          </svg>
          Back
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-7">
            <Image
              src={artwork.image}
              alt={artwork.title}
              width={900}
              height={1100}
              className="w-full h-auto object-cover img-reveal"
              priority
            />
          </div>

          <div className="lg:col-span-5 lg:pt-8">
            <p className="text-muted text-[11px] tracking-[0.2em] uppercase">
              {artwork.category}
            </p>
            <h1 className="text-foreground text-2xl sm:text-3xl font-light mt-2 leading-tight">
              {artwork.title}
            </h1>
            <p className="text-subtle text-xl font-light mt-4">
              ${artwork.price.toLocaleString()}
            </p>

            <div className="w-8 h-px bg-border my-8" />

            <p className="text-muted text-[13px] leading-[1.8]">
              {artwork.description}
            </p>

            <div className="mt-10 space-y-3">
              {[
                ["Medium", artwork.medium],
                ["Dimensions", artwork.dimensions],
                ["Year", String(artwork.year)],
                ["Status", "Available"],
              ]
                .filter(([, v]) => v)
                .map(([label, value]) => (
                  <div key={label} className="flex items-baseline justify-between text-[12px]">
                    <span className="text-muted tracking-wide">{label}</span>
                    <span className="text-foreground font-light">{value}</span>
                  </div>
                ))}
            </div>

            <button
              onClick={() => addToCart(artwork)}
              className="mt-10 w-full py-3.5 text-[11px] tracking-[0.2em] uppercase text-background bg-foreground hover:bg-accent transition-colors duration-300 cursor-pointer"
            >
              Add to Cart
            </button>

            <p className="text-muted text-[10px] tracking-wider text-center mt-3">
              Free worldwide shipping on orders over $500
            </p>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-24 mb-8">
            <p className="text-muted text-[11px] tracking-[0.2em] uppercase mb-8">
              Related Works
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {related.map((r) => (
                <Link
                  key={r.id}
                  href={`/artwork/${r.id}`}
                  className="group"
                >
                  <div className="overflow-hidden">
                    <Image
                      src={r.image}
                      alt={r.title}
                      width={400}
                      height={500}
                      className="w-full h-60 object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <h3 className="text-foreground text-[13px] font-light mt-3">
                    {r.title}
                  </h3>
                  <p className="text-muted text-[11px] mt-0.5">
                    ${r.price.toLocaleString()}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
