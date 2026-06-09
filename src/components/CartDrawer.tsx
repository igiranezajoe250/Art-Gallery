"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export function CartDrawer() {
  const {
    items,
    removeFromCart,
    updateQuantity,
    totalPrice,
    totalItems,
    isCartOpen,
    setIsCartOpen,
  } = useCart();

  if (!isCartOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-background border-l border-border z-50 flex flex-col">
        <div className="flex items-center justify-between px-8 py-6">
          <h2 className="text-foreground text-xs tracking-[0.2em] uppercase font-light">
            Cart ({totalItems})
          </h2>
          <button
            onClick={() => setIsCartOpen(false)}
            className="text-muted hover:text-foreground transition-colors cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-8">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-muted">
              <p className="text-xs tracking-wide">Your cart is empty</p>
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              {items.map((item) => (
                <div key={item.artwork.id} className="flex gap-4">
                  <Image
                    src={item.artwork.image}
                    alt={item.artwork.title}
                    width={80}
                    height={100}
                    className="w-20 h-24 object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-foreground text-[13px] font-light truncate">
                      {item.artwork.title}
                    </h3>
                    <p className="text-muted text-[11px] mt-0.5">
                      {item.artwork.medium}
                    </p>
                    <p className="text-subtle text-[13px] mt-1">
                      ${item.artwork.price.toLocaleString()}
                    </p>
                    <div className="flex items-center gap-3 mt-2">
                      <button
                        onClick={() => updateQuantity(item.artwork.id, item.quantity - 1)}
                        className="text-muted hover:text-foreground text-xs transition-colors cursor-pointer"
                      >
                        −
                      </button>
                      <span className="text-foreground text-[12px] w-4 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.artwork.id, item.quantity + 1)}
                        className="text-muted hover:text-foreground text-xs transition-colors cursor-pointer"
                      >
                        +
                      </button>
                      <button
                        onClick={() => removeFromCart(item.artwork.id)}
                        className="ml-auto text-muted hover:text-foreground text-[10px] tracking-wider uppercase transition-colors cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="px-8 py-6 border-t border-border">
            <div className="flex items-center justify-between mb-5">
              <span className="text-xs tracking-[0.15em] uppercase text-muted">Total</span>
              <span className="text-foreground text-base font-light">
                ${totalPrice.toLocaleString()}
              </span>
            </div>
            <Link
              href="/checkout"
              onClick={() => setIsCartOpen(false)}
              className="block w-full py-3 text-[11px] tracking-[0.2em] uppercase text-center text-background bg-foreground hover:bg-accent transition-colors duration-300"
            >
              Checkout
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
