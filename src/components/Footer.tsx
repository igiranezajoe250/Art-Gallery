import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border">
      <div className="max-w-[1800px] mx-auto px-6 sm:px-10 lg:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <p className="text-foreground text-sm font-light tracking-[0.2em] uppercase mb-4">
              Alkebulan Art Design
            </p>
            <p className="text-muted text-[12px] leading-relaxed max-w-sm">
              Authentic handcrafted African art. Wood carvings, sculptures,
              paintings, and relief work — each piece a story of heritage and
              craftsmanship.
            </p>
          </div>

          <div>
            <p className="text-subtle text-[11px] tracking-[0.15em] uppercase mb-4">
              Navigate
            </p>
            <div className="flex flex-col gap-2">
              <Link href="/" className="text-muted text-[12px] hover:text-foreground transition-colors">
                Gallery
              </Link>
              <Link href="/about" className="text-muted text-[12px] hover:text-foreground transition-colors">
                About
              </Link>
              <Link href="/contact" className="text-muted text-[12px] hover:text-foreground transition-colors">
                Contact
              </Link>
            </div>
          </div>

          <div>
            <p className="text-subtle text-[11px] tracking-[0.15em] uppercase mb-4">
              Contact
            </p>
            <div className="flex flex-col gap-2 text-muted text-[12px]">
              <p>Stockholm, Sweden</p>
              <p>Kigali, Rwanda</p>
              <a href="mailto:davidbitero19980@gmail.com" className="hover:text-foreground transition-colors">
                davidbitero19980@gmail.com
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border flex items-center justify-between">
          <p className="text-muted text-[11px] tracking-wider">
            &copy; {new Date().getFullYear()} ALKEBULAN ART DESIGN LTD
          </p>
          <p className="text-muted text-[11px] tracking-wider">
            African Art &middot; Global Reach
          </p>
        </div>
      </div>
    </footer>
  );
}
