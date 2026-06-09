"use client";

import { useState } from "react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="page-in min-h-screen pt-28 sm:pt-32">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-16">
        <p className="text-muted text-[11px] tracking-[0.2em] uppercase mb-3">
          Contact
        </p>
        <h1 className="text-foreground text-3xl sm:text-4xl font-light leading-tight max-w-md">
          Let&apos;s connect
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mt-16">
          <div>
            {sent ? (
              <div className="py-16 text-center">
                <p className="text-foreground text-lg font-light mb-2">Message sent</p>
                <p className="text-muted text-[13px]">We&apos;ll be in touch shortly.</p>
              </div>
            ) : (
              <form
                onSubmit={(e) => { e.preventDefault(); setSent(true); }}
                className="space-y-6"
              >
                <input
                  required
                  type="text"
                  placeholder="Name"
                  className="w-full bg-transparent border-b border-border py-3 text-foreground text-[13px] placeholder:text-muted/50 focus:outline-none focus:border-subtle transition-colors"
                />
                <input
                  required
                  type="email"
                  placeholder="Email"
                  className="w-full bg-transparent border-b border-border py-3 text-foreground text-[13px] placeholder:text-muted/50 focus:outline-none focus:border-subtle transition-colors"
                />
                <input
                  type="text"
                  placeholder="Subject"
                  className="w-full bg-transparent border-b border-border py-3 text-foreground text-[13px] placeholder:text-muted/50 focus:outline-none focus:border-subtle transition-colors"
                />
                <textarea
                  required
                  rows={4}
                  placeholder="Message"
                  className="w-full bg-transparent border-b border-border py-3 text-foreground text-[13px] placeholder:text-muted/50 focus:outline-none focus:border-subtle transition-colors resize-none"
                />
                <button
                  type="submit"
                  className="w-full py-3.5 text-[11px] tracking-[0.2em] uppercase text-background bg-foreground hover:bg-accent transition-colors duration-300 cursor-pointer mt-4"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

          <div className="space-y-12 lg:pt-2">
            <div>
              <p className="text-subtle text-[11px] tracking-[0.15em] uppercase mb-3">
                Stockholm
              </p>
              <div className="space-y-1 text-muted text-[13px]">
                <p>Spånga, PO Box 16341</p>
                <p>Stockholm, Sweden</p>
                <a href="mailto:davidbitero19980@gmail.com" className="block hover:text-foreground transition-colors mt-2">
                  davidbitero19980@gmail.com
                </a>
                <a href="tel:+46703236544" className="block hover:text-foreground transition-colors">
                  +46 70 323 6544
                </a>
              </div>
            </div>

            <div>
              <p className="text-subtle text-[11px] tracking-[0.15em] uppercase mb-3">
                Kigali
              </p>
              <div className="space-y-1 text-muted text-[13px]">
                <p>Gasabo District, Kinyinya Sector</p>
                <p>Kagugu Cell, Kabuhunde 1 Village</p>
                <p>Kigali City, Rwanda</p>
                <a href="mailto:nshimiyimanajeanpaul54@gmail.com" className="block hover:text-foreground transition-colors mt-2">
                  nshimiyimanajeanpaul54@gmail.com
                </a>
                <a href="tel:+250782124529" className="block hover:text-foreground transition-colors">
                  +250 782 124 529
                </a>
              </div>
            </div>

            <div>
              <p className="text-subtle text-[11px] tracking-[0.15em] uppercase mb-3">
                Company
              </p>
              <p className="text-muted text-[13px]">ALKEBULAN ART DESIGN LTD</p>
              <p className="text-muted text-[12px] mt-1">
                Equity Bank &middot; 4009100508541
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
