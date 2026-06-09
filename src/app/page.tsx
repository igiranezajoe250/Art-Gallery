import { Gallery } from "@/components/Gallery";
import { FloatingBadge } from "@/components/FloatingBadge";

export default function Home() {
  return (
    <div className="page-in">
      <FloatingBadge />
      <div className="max-w-[1800px] mx-auto px-6 sm:px-10 lg:px-16 pt-28 sm:pt-32 pb-8">
        <Gallery />
      </div>
    </div>
  );
}
