import { useState, useEffect, useRef, useCallback } from 'react';

export function useCarousel(imageCount: number, interval = 3000) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const timerRef = useRef<number | null>(null);

  // Auto-cycle effect with setInterval
  useEffect(() => {
    if (!isPlaying || imageCount === 0) {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    timerRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % imageCount);
    }, interval);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isPlaying, imageCount, interval]);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % imageCount);
  }, [imageCount]);

  const goToPrevious = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + imageCount) % imageCount);
  }, [imageCount]);

  const goToIndex = useCallback((index: number) => {
    if (index >= 0 && index < imageCount) {
      setCurrentIndex(index);
    }
  }, [imageCount]);

  const pause = useCallback(() => setIsPlaying(false), []);
  const resume = useCallback(() => setIsPlaying(true), []);

  return {
    currentIndex,
    isPlaying,
    goToNext,
    goToPrevious,
    goToIndex,
    pause,
    resume,
  };
}
