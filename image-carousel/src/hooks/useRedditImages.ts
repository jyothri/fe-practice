import { useState, useEffect, useCallback } from 'react';
import type { CarouselImage } from '../types';

const API_URL = 'https://picsum.photos/v2/list?page=1&limit=5';

interface PicsumImage {
  id: string;
  author: string;
  width: number;
  height: number;
  url: string;
  download_url: string;
}

export function useRedditImages() {
  const [images, setImages] = useState<CarouselImage[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchImages = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000);

      const response = await fetch(API_URL, {
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`Failed to fetch images: ${response.status}`);
      }

      const json: PicsumImage[] = await response.json();

      if (json.length === 0) {
        throw new Error('No images found in response');
      }

      // Convert to CarouselImage format
      const carouselImages: CarouselImage[] = json.map((img) => ({
        id: img.id,
        url: img.download_url,
        title: `Photo by ${img.author}`,
      }));

      setImages(carouselImages);
    } catch (err) {
      if (err instanceof Error) {
        if (err.name === 'AbortError') {
          setError('Request timed out. Please try again.');
        } else {
          setError(err.message);
        }
      } else {
        setError('An unexpected error occurred');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchImages();
  }, [fetchImages]);

  return { images, loading, error, refetch: fetchImages };
}
