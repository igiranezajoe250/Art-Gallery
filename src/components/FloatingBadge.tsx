"use client";

export function FloatingBadge() {
  return (
    <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-10 opacity-[0.035]">
      <svg viewBox="0 0 200 200" className="w-[500px] h-[500px] spin-slow">
        <defs>
          <path
            id="circlePath"
            d="M 100, 100 m -75, 0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0"
          />
        </defs>
        <text
          fill="currentColor"
          className="text-foreground"
          fontSize="11.5"
          letterSpacing="6"
          fontFamily="sans-serif"
        >
          <textPath xlinkHref="#circlePath">
            ALKEBULAN ART DESIGN · AFRICAN HERITAGE · HANDCRAFTED ·
          </textPath>
        </text>
      </svg>
    </div>
  );
}
