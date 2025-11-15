import { ShoppingBag, Search, User } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NavigationProps {
  isVisible: boolean;
}

export default function Navigation({ isVisible }: NavigationProps) {
  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-full"
      }`}
    >
      <div className="backdrop-blur-md bg-background/80 border-b border-border/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-12">
              <h1 className="font-serif text-2xl font-bold tracking-tight" data-testid="text-logo">
                elkostart
              </h1>
              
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
  );
}
