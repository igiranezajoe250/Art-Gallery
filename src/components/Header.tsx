"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useEffect, useState } from "react";

export function Header() {
  const { totalItems, setIsCartOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/90 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1800px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <Link href="/" className="group flex items-baseline gap-2">
            <span className="text-foreground text-sm sm:text-base font-light tracking-[0.25em] uppercase group-hover:text-accent transition-colors duration-300">
              Alkebulan
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-10 text-xs tracking-[0.15em] uppercase">
            <Link href="/" className="text-subtle hover:text-foreground transition-colors duration-300">
              Gallery
            </Link>
            <Link href="/about" className="text-subtle hover:text-foreground transition-colors duration-300">
              About
            </Link>
            <Link href="/contact" className="text-subtle hover:text-foreground transition-colors duration-300">
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-6">
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative text-subtle hover:text-foreground transition-colors duration-300 cursor-pointer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
              </svg>
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-accent text-background text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-medium">
                  {totalItems}
                </span>
              )}
            </button>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden text-subtle hover:text-foreground transition-colors cursor-pointer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="w-5 h-5">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9h16.5m-16.5 6.75h16.5" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="md:hidden pb-6 flex flex-col gap-4 text-xs tracking-[0.15em] uppercase">
            <Link href="/" onClick={() => setMenuOpen(false)} className="text-subtle hover:text-foreground transition-colors">
              Gallery
            </Link>
            <Link href="/about" onClick={() => setMenuOpen(false)} className="text-subtle hover:text-foreground transition-colors">
              About
            </Link>
            <Link href="/contact" onClick={() => setMenuOpen(false)} className="text-subtle hover:text-foreground transition-colors">
              Contact
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
