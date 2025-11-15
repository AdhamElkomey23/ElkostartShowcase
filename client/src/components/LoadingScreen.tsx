import { useState, useEffect } from "react";

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const [isSliding, setIsSliding] = useState(false);

  useEffect(() => {
    const typingTimer = setTimeout(() => {
      setIsTypingComplete(true);
    }, 2000);

    return () => clearTimeout(typingTimer);
  }, []);

  useEffect(() => {
    if (isTypingComplete) {
      const slideTimer = setTimeout(() => {
        setIsSliding(true);
      }, 500);

      const completeTimer = setTimeout(() => {
        onComplete();
      }, 1500);

      return () => {
        clearTimeout(slideTimer);
        clearTimeout(completeTimer);
      };
    }
  }, [isTypingComplete, onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>
      
      <div
        className={`relative ${
          isSliding ? "animate-slide-up" : ""
        }`}
      >
        <h1 className="font-serif text-6xl md:text-8xl font-bold text-foreground tracking-tight">
          <span className="inline-block overflow-hidden whitespace-nowrap border-r-4 border-foreground animate-typewriter">
            elkostart
          </span>
        </h1>
      </div>
    </div>
  );
}
