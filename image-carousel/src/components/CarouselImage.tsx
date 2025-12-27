import { useState } from 'react';
import type { CarouselImage as CarouselImageType } from '../types';
import { LoadingSpinner } from './LoadingSpinner';

interface CarouselImageProps {
  image: CarouselImageType;
  isActive: boolean;
}

export function CarouselImage({ image, isActive }: CarouselImageProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <div className={`carousel-image ${isActive ? 'active' : ''}`}>
      {!imageLoaded && !imageError && <LoadingSpinner />}
      {imageError && <div className="image-error">Failed to load image</div>}
      <img
        src={image.url}
        alt={image.title}
        onLoad={() => setImageLoaded(true)}
        onError={() => setImageError(true)}
        style={{ display: imageLoaded ? 'block' : 'none' }}
      />
    </div>
  );
}
