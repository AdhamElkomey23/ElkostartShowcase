import { useState, useEffect } from "react";
import { ShoppingBag, Search, User, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { products } from "@shared/schema";

import oliveImage from "@assets/generated_images/Model_in_olive_streetwear_74c70da7.png";
import peachImage from "@assets/generated_images/Model_in_peach_blazer_57ec7c78.png";
import creamImage from "@assets/generated_images/Model_in_cream_hat_eaf39f1b.png";
import orangeImage from "@assets/generated_images/Model_in_orange_hoodie_53eff71d.png";
import whiteImage from "@assets/generated_images/Model_in_white_turtleneck_2ea3925a.png";

const imageMap: Record<string, string> = {
  "Model_in_olive_streetwear_74c70da7.png": oliveImage,
  "Model_in_peach_blazer_57ec7c78.png": peachImage,
  "Model_in_cream_hat_eaf39f1b.png": creamImage,
  "Model_in_orange_hoodie_53eff71d.png": orangeImage,
  "Model_in_white_turtleneck_2ea3925a.png": whiteImage,
};

export default function Home() {
  const [loadingPhase, setLoadingPhase] = useState<"typing" | "transitioning" | "complete">("typing");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const typingTimer = setTimeout(() => {
      setLoadingPhase("transitioning");
    }, 2500);

    return () => clearTimeout(typingTimer);
  }, []);

  useEffect(() => {
    if (loadingPhase === "transitioning") {
      const transitionTimer = setTimeout(() => {
        setLoadingPhase("complete");
      }, 1000);

      return () => clearTimeout(transitionTimer);
    }
  }, [loadingPhase]);

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? products.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === products.length - 1 ? 0 : prev + 1));
  };

  const getVisibleProducts = () => {
    const visible = [];
    for (let i = 0; i < 3; i++) {
      const index = (currentIndex + i) % products.length;
      visible.push(products[index]);
    }
    return visible;
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {loadingPhase === "typing" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
          </div>
        </div>
      )}

      <div
        className={`fixed z-50 transition-all duration-1000 ${
          loadingPhase === "typing"
            ? "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            : "top-6 left-8 translate-x-0 translate-y-0"
        }`}
      >
        <h1
          className={`font-serif font-bold tracking-tight transition-all duration-1000 ${
            loadingPhase === "typing"
              ? "text-6xl md:text-8xl"
              : "text-2xl"
          }`}
          data-testid="text-logo"
        >
          {loadingPhase === "typing" ? (
            <span className="inline-block overflow-hidden whitespace-nowrap border-r-4 border-foreground animate-typewriter">
              elkostart
            </span>
          ) : (
            "elkostart"
          )}
        </h1>
      </div>

      <nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-700 ${
          loadingPhase === "complete" ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="backdrop-blur-md bg-background/80 border-b border-border/50">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex items-center justify-between h-20">
              <div className="flex items-center gap-12">
                <div className="w-40" />
                
                <div className="hidden md:flex items-center gap-8">
                  <Button
                    variant="ghost"
                    className="text-sm font-medium uppercase tracking-wider hover-elevate active-elevate-2"
                    data-testid="link-home"
                  >
                    Home
                  </Button>
                  <Button
                    variant="ghost"
                    className="text-sm font-medium uppercase tracking-wider hover-elevate active-elevate-2"
                    data-testid="link-shop"
                  >
                    Shop
                  </Button>
                  <Button
                    variant="ghost"
                    className="text-sm font-medium uppercase tracking-wider hover-elevate active-elevate-2"
                    data-testid="link-collections"
                  >
                    Collections
                  </Button>
                  <Button
                    variant="ghost"
                    className="text-sm font-medium uppercase tracking-wider hover-elevate active-elevate-2"
                    data-testid="link-about"
                  >
                    About
                  </Button>
                  <Button
                    variant="ghost"
                    className="text-sm font-medium uppercase tracking-wider hover-elevate active-elevate-2"
                    data-testid="link-contact"
                  >
                    Contact
                  </Button>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  size="icon"
                  variant="ghost"
                  className="hover-elevate active-elevate-2"
                  data-testid="button-search"
                >
                  <Search className="w-5 h-5" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="hover-elevate active-elevate-2"
                  data-testid="button-account"
                >
                  <User className="w-5 h-5" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="hover-elevate active-elevate-2 relative"
                  data-testid="button-cart"
                >
                  <ShoppingBag className="w-5 h-5" />
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center font-semibold">
                    0
                  </span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div
        className={`transition-opacity duration-1000 ${
          loadingPhase === "complete" ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="relative min-h-screen pt-20 overflow-hidden bg-background">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-border/20 to-transparent transform -rotate-45" />
            <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-border/20 to-transparent transform rotate-45" />
            <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-border/10 to-transparent" />
            <div className="absolute bottom-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-border/10 to-transparent" />
          </div>

          <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-20">
            <div className="text-center mb-16">
              <div className="inline-block px-4 py-2 rounded-full border border-border/50 bg-muted/30 mb-8">
                <span className="text-sm font-medium uppercase tracking-wider text-muted-foreground" data-testid="text-collection-badge">
                  New Spring Collection 2025
                </span>
              </div>

              <h2
                className="font-serif text-5xl md:text-7xl font-bold text-foreground mb-6 leading-tight tracking-tight"
                data-testid="text-hero-headline"
              >
                Where style speaks,<br />
                trends resonate,<br />
                fashion flourishes
              </h2>

              <p
                className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground leading-relaxed mb-10"
                data-testid="text-hero-description"
              >
                Unveiling a fashion destination where trends blend seamlessly with your
                individual style aspirations. Discover today's most coveted pieces,
                curated for the modern aesthetic.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4 mb-20">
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

            <div className="relative">
              <div className="flex items-center gap-6 justify-center">
                <Button
                  size="icon"
                  variant="outline"
                  onClick={handlePrevious}
                  className="hover-elevate active-elevate-2 bg-background/80 backdrop-blur-sm rounded-full w-12 h-12 z-10"
                  data-testid="button-carousel-prev"
                >
                  <ChevronLeft className="w-6 h-6" />
                </Button>

                <div className="flex gap-6 overflow-hidden">
                  {getVisibleProducts().map((product, idx) => (
                    <div
                      key={`${product.id}-${idx}`}
                      className="relative group hover-elevate active-elevate-2"
                      data-testid={`card-product-${product.id}`}
                    >
                      <div className="w-64 h-80 overflow-visible rounded-t-full rounded-b-3xl bg-muted">
                        <img
                          src={imageMap[product.image]}
                          alt={product.title}
                          className="w-full h-full object-cover rounded-t-full rounded-b-3xl"
                          data-testid={`img-product-${product.id}`}
                        />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-t-full rounded-b-3xl flex items-end justify-center pb-6 pointer-events-none">
                        <div className="text-center">
                          <p className="text-sm font-medium text-foreground uppercase tracking-wider">
                            {product.category}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <Button
                  size="icon"
                  variant="outline"
                  onClick={handleNext}
                  className="hover-elevate active-elevate-2 bg-background/80 backdrop-blur-sm rounded-full w-12 h-12 z-10"
                  data-testid="button-carousel-next"
                >
                  <ChevronRight className="w-6 h-6" />
                </Button>
              </div>

              <div className="flex justify-center gap-2 mt-8">
                {products.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      idx === currentIndex ? "bg-foreground w-8" : "bg-muted-foreground/30"
                    }`}
                    data-testid={`button-dot-${idx}`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
        </div>
      </div>
    </div>
  );
}
