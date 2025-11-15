import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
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

interface ProductCarouselProps {
  isVisible: boolean;
}

export default function ProductCarousel({ isVisible }: ProductCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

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
    <div
      className={`relative transition-all duration-1000 delay-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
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
  );
}
