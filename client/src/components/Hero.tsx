import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import ProductCarousel from "./ProductCarousel";

interface HeroProps {
  isVisible: boolean;
}

export default function Hero({ isVisible }: HeroProps) {
  return (
    <div className="relative min-h-screen pt-20 overflow-hidden bg-background">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-border/20 to-transparent transform -rotate-45" />
        <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-border/20 to-transparent transform rotate-45" />
        <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-border/10 to-transparent" />
        <div className="absolute bottom-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-border/10 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-20">
        <div className="text-center mb-16">
          <div
            className={`inline-block px-4 py-2 rounded-full border border-border/50 bg-muted/30 mb-8 transition-all duration-700 delay-300 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <span className="text-sm font-medium uppercase tracking-wider text-muted-foreground" data-testid="text-collection-badge">
              New Spring Collection 2025
            </span>
          </div>

          <h2
            className={`font-serif text-5xl md:text-7xl font-bold text-foreground mb-6 leading-tight tracking-tight transition-all duration-700 delay-400 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            data-testid="text-hero-headline"
          >
            Where style speaks,<br />
            trends resonate,<br />
            fashion flourishes
          </h2>

          <p
            className={`max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground leading-relaxed mb-10 transition-all duration-700 delay-500 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            data-testid="text-hero-description"
          >
            Unveiling a fashion destination where trends blend seamlessly with your
            individual style aspirations. Discover today's most coveted pieces,
            curated for the modern aesthetic.
          </p>

          <div
            className={`flex flex-wrap items-center justify-center gap-4 mb-20 transition-all duration-700 delay-600 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <Button
              size="lg"
              className="hover-elevate active-elevate-2 text-base font-medium uppercase tracking-wider px-8"
              data-testid="button-explore-collection"
            >
              Explore Collection
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="hover-elevate active-elevate-2 text-base font-medium uppercase tracking-wider px-8"
              data-testid="button-view-lookbook"
            >
              View Lookbook
            </Button>
          </div>
        </div>

        <ProductCarousel isVisible={isVisible} />
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </div>
  );
}
