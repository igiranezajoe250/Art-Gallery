import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="page-in min-h-screen pt-28 sm:pt-32">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-16">
        <p className="text-muted text-[11px] tracking-[0.2em] uppercase mb-3">
          About
        </p>
        <h1 className="text-foreground text-3xl sm:text-4xl font-light leading-tight max-w-lg">
          Bridging African heritage with the world
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-16">
          <div>
            <Image
              src="/artwork/2A5A6546.jpg.jpeg"
              alt="Master craftsman"
              width={600}
              height={700}
              className="w-full h-auto object-cover img-reveal"
            />
          </div>
          <div className="lg:pt-12">
            <p className="text-muted text-[13px] leading-[1.9]">
              ALKEBULAN ART DESIGN LTD is dedicated to preserving and promoting
              African artistic heritage. Our master artisans create stunning wood
              carvings, sculptures, paintings, and relief works that capture the
              essence of African culture, wildlife, and spirituality.
            </p>
            <p className="text-muted text-[13px] leading-[1.9] mt-6">
              Every piece is handcrafted with generations of knowledge passed
              down through traditional apprenticeship. When you purchase from us,
              you invest in culture, community, and craftsmanship.
            </p>

            <div className="w-8 h-px bg-border my-10" />

            <div className="grid grid-cols-3 gap-6">
              {[
                ["100%", "Handcrafted"],
                ["23+", "Artworks"],
                ["2", "Locations"],
              ].map(([num, label]) => (
                <div key={label}>
                  <p className="text-foreground text-2xl font-light">{num}</p>
                  <p className="text-muted text-[11px] tracking-wide mt-1">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-24 max-w-2xl">
          <p className="text-muted text-[11px] tracking-[0.2em] uppercase mb-4">
            Our Mission
          </p>
          <p className="text-foreground text-lg sm:text-xl font-light leading-relaxed">
            We believe that art transcends borders. Our mission is to bring the
            rich artistic traditions of Africa to collectors and art lovers
            worldwide, while supporting the livelihoods of skilled artisans.
          </p>
        </div>
      </div>
    </div>
  );
}
