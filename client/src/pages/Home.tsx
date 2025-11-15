import { useState, useEffect } from "react";
import { ShoppingBag, Search, User, ArrowRight } from "lucide-react";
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

            <div className="relative w-full">
              <div className="relative w-full flex items-end justify-center" style={{ minHeight: "500px" }}>
                {products.map((product, idx) => {
                  const totalProducts = products.length;
                  const middleIndex = Math.floor(totalProducts / 2);
                  const isMiddle = idx === middleIndex;
                  
                  const position = idx - middleIndex;
                  const translateY = Math.abs(position) * 40;
                  const scale = isMiddle ? 1 : 0.85;
                  
                  return (
                    <div
                      key={product.id}
                      className="relative group hover-elevate active-elevate-2 transition-all duration-300"
                      style={{
                        transform: `translateY(${translateY}px) scale(${scale})`,
                        width: "280px",
                        marginLeft: idx === 0 ? "0" : "-40px",
                      }}
                      data-testid={`card-product-${product.id}`}
                    >
                      <div className="w-full h-96 overflow-visible rounded-t-full rounded-b-3xl bg-muted">
                        <img
                          src={imageMap[product.image]}
                          alt={product.title}
                          className="w-full h-full object-cover rounded-t-full rounded-b-3xl"
                          data-testid={`img-product-${product.id}`}
                        />
                      </div>
                      <div 
                        className={`absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent transition-opacity duration-300 rounded-t-full rounded-b-3xl flex flex-col items-center justify-end pb-8 pointer-events-none ${
                          isMiddle ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                        }`}
                      >
                        <div className="text-center">
                          <p className="text-lg font-semibold text-foreground mb-1" data-testid={`text-product-title-${product.id}`}>
                            {product.title}
                          </p>
                          <p className="text-base font-medium text-muted-foreground" data-testid={`text-product-price-${product.id}`}>
                            ${product.price}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
        </div>
      </div>
    </div>
  );
}
