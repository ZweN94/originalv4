import { useState, useEffect, useRef, useCallback } from "react";

/**
 * A throttled scroll hook that limits scroll event updates
 * to improve performance on heavy pages
 * 
 * @param threshold - Minimum scroll distance before state updates
 * @param throttleMs - Minimum time between updates in milliseconds
 */
export function useThrottledScroll(threshold: number = 50, throttleMs: number = 100) {
  const [scrollY, setScrollY] = useState(0);
  const [isScrollingDown, setIsScrollingDown] = useState(false);
  const lastScrollY = useRef(0);
  const lastUpdateTime = useRef(0);
  const rafId = useRef<number | null>(null);

  const handleScroll = useCallback(() => {
    const now = Date.now();
    
    if (now - lastUpdateTime.current < throttleMs) {
      return;
    }

    const currentScrollY = window.scrollY;
    const diff = Math.abs(currentScrollY - lastScrollY.current);

    if (diff >= threshold) {
      setIsScrollingDown(currentScrollY > lastScrollY.current);
      setScrollY(currentScrollY);
      lastScrollY.current = currentScrollY;
      lastUpdateTime.current = now;
    }
  }, [threshold, throttleMs]);

  useEffect(() => {
    const onScroll = () => {
      if (rafId.current) {
        cancelAnimationFrame(rafId.current);
      }
      rafId.current = requestAnimationFrame(handleScroll);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId.current) {
        cancelAnimationFrame(rafId.current);
      }
    };
  }, [handleScroll]);

  return { scrollY, isScrollingDown };
}

/**
 * Simple hook to track if scroll position is past a threshold
 * Uses passive scroll listener and RAF for optimal performance
 */
export function useScrollPastThreshold(threshold: number = 300) {
  const [isPast, setIsPast] = useState(false);
  const rafId = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      if (rafId.current) return; // Skip if already pending
      
      rafId.current = requestAnimationFrame(() => {
        const shouldBePast = window.scrollY > threshold;
        setIsPast(prev => {
          if (prev !== shouldBePast) return shouldBePast;
          return prev;
        });
        rafId.current = null;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    
    // Initial check
    onScroll();
    
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId.current) {
        cancelAnimationFrame(rafId.current);
      }
    };
  }, [threshold]);

  return isPast;
}