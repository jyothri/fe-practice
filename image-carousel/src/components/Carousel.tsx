import type { CarouselImage as CarouselImageType } from '../types';
import { useCarousel } from '../hooks/useCarousel';
import { useKeyboardNavigation } from '../hooks/useKeyboardNavigation';
import { CarouselImage } from './CarouselImage';
import { NavigationButton } from './NavigationButton';
import { ImageIndicators } from './ImageIndicators';

interface CarouselProps {
  images: CarouselImageType[];
}

export function Carousel({ images }: CarouselProps) {
  const { currentIndex, goToNext, goToPrevious, goToIndex, pause, resume } =
    useCarousel(images.length);

  useKeyboardNavigation(goToNext, goToPrevious);

  return (
    <div className="carousel" onMouseEnter={pause} onMouseLeave={resume}>
      <div className="carousel-viewport">
        {images.map((image, index) => (
          <CarouselImage
            key={image.id}
            image={image}
            isActive={index === currentIndex}
          />
        ))}
      </div>

      <div className="carousel-controls">
        <NavigationButton
          direction="prev"
          onClick={goToPrevious}
          ariaLabel="Previous image"
        />

        <ImageIndicators
          count={images.length}
          activeIndex={currentIndex}
          onIndicatorClick={goToIndex}
        />

        <NavigationButton
          direction="next"
          onClick={goToNext}
          ariaLabel="Next image"
        />
      </div>
    </div>
  );
}
