"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useState } from "react";

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="page-in min-h-screen flex items-center justify-center px-6">
        <div className="max-w-md text-center">
          <p className="text-foreground text-xl font-light mb-3">
            Order placed successfully
          </p>
          <p className="text-muted text-[13px] leading-relaxed mb-8">
            Thank you for your purchase. We will contact you to confirm your
            order and arrange delivery.
          </p>
          <div className="text-left border border-border p-6 mb-8">
            <p className="text-subtle text-[11px] tracking-[0.15em] uppercase mb-3">
              Payment Details
            </p>
            <div className="space-y-1 text-[13px]">
              <p className="text-muted">Bank: <span className="text-foreground">Equity Bank</span></p>
              <p className="text-muted">Account: <span className="text-foreground">4009100508541</span></p>
              <p className="text-muted">Name: <span className="text-foreground">ALKEBULAN ART DESIGN LTD</span></p>
            </div>
          </div>
          <Link
            href="/"
            className="inline-block px-10 py-3 text-[11px] tracking-[0.2em] uppercase text-background bg-foreground hover:bg-accent transition-colors duration-300"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="page-in min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-foreground text-lg font-light mb-4">Your cart is empty</p>
          <Link href="/" className="text-muted text-xs tracking-wider uppercase hover:text-foreground transition-colors">
            Browse the Gallery
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-in min-h-screen pt-28 sm:pt-32">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-16">
        <p className="text-muted text-[11px] tracking-[0.2em] uppercase mb-3">
          Checkout
        </p>
        <h1 className="text-foreground text-3xl font-light">
          Complete your order
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mt-12">
          <div className="lg:col-span-7">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                clearCart();
                setSubmitted(true);
              }}
            >
              <p className="text-subtle text-[11px] tracking-[0.15em] uppercase mb-6">
                Shipping
              </p>
              <div className="space-y-5">
                <div className="grid grid-cols-2 gap-5">
                  <input required type="text" placeholder="First Name"
                    className="w-full bg-transparent border-b border-border py-3 text-foreground text-[13px] placeholder:text-muted/50 focus:outline-none focus:border-subtle transition-colors" />
                  <input required type="text" placeholder="Last Name"
                    className="w-full bg-transparent border-b border-border py-3 text-foreground text-[13px] placeholder:text-muted/50 focus:outline-none focus:border-subtle transition-colors" />
                </div>
                <input required type="email" placeholder="Email"
                  className="w-full bg-transparent border-b border-border py-3 text-foreground text-[13px] placeholder:text-muted/50 focus:outline-none focus:border-subtle transition-colors" />
                <input required type="tel" placeholder="Phone"
                  className="w-full bg-transparent border-b border-border py-3 text-foreground text-[13px] placeholder:text-muted/50 focus:outline-none focus:border-subtle transition-colors" />
                <input required type="text" placeholder="Address"
                  className="w-full bg-transparent border-b border-border py-3 text-foreground text-[13px] placeholder:text-muted/50 focus:outline-none focus:border-subtle transition-colors" />
                <div className="grid grid-cols-2 gap-5">
                  <input required type="text" placeholder="City"
                    className="w-full bg-transparent border-b border-border py-3 text-foreground text-[13px] placeholder:text-muted/50 focus:outline-none focus:border-subtle transition-colors" />
                  <input required type="text" placeholder="Country"
                    className="w-full bg-transparent border-b border-border py-3 text-foreground text-[13px] placeholder:text-muted/50 focus:outline-none focus:border-subtle transition-colors" />
                </div>
              </div>

              <div className="mt-12">
                <p className="text-subtle text-[11px] tracking-[0.15em] uppercase mb-4">
                  Payment
                </p>
                <p className="text-muted text-[13px] leading-relaxed mb-4">
                  Payment is via bank transfer. After placing your order, transfer
                  the total to:
                </p>
                <div className="border border-border p-5 space-y-1 text-[13px]">
                  <p className="text-muted">Bank: <span className="text-foreground">Equity Bank</span></p>
                  <p className="text-muted">Account: <span className="text-foreground">4009100508541</span></p>
                  <p className="text-muted">Name: <span className="text-foreground">ALKEBULAN ART DESIGN LTD</span></p>
                </div>
              </div>

              <button
                type="submit"
                className="mt-10 w-full py-3.5 text-[11px] tracking-[0.2em] uppercase text-background bg-foreground hover:bg-accent transition-colors duration-300 cursor-pointer"
              >
                Place Order — ${totalPrice.toLocaleString()}
              </button>
            </form>
          </div>

          <div className="lg:col-span-5">
            <div className="sticky top-28">
              <p className="text-subtle text-[11px] tracking-[0.15em] uppercase mb-6">
                Summary
              </p>
              <div className="space-y-5">
                {items.map((item) => (
                  <div key={item.artwork.id} className="flex gap-4">
                    <Image
                      src={item.artwork.image}
                      alt={item.artwork.title}
                      width={70}
                      height={90}
                      className="w-16 h-20 object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-foreground text-[13px] font-light truncate">
                        {item.artwork.title}
                      </p>
                      <p className="text-muted text-[11px]">Qty: {item.quantity}</p>
                    </div>
                    <span className="text-subtle text-[13px]">
                      ${(item.artwork.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-border mt-6 pt-6 flex items-center justify-between">
                <span className="text-[11px] tracking-[0.15em] uppercase text-muted">
                  Total
                </span>
                <span className="text-foreground text-lg font-light">
                  ${totalPrice.toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
