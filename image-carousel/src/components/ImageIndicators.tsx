interface ImageIndicatorsProps {
  count: number;
  activeIndex: number;
  onIndicatorClick: (index: number) => void;
}

export function ImageIndicators({
  count,
  activeIndex,
  onIndicatorClick,
}: ImageIndicatorsProps) {
  return (
    <div className="indicators">
      {Array.from({ length: count }).map((_, index) => (
        <button
          key={index}
          className={`indicator-dot ${index === activeIndex ? 'active' : ''}`}
          onClick={() => onIndicatorClick(index)}
          aria-label={`Go to image ${index + 1}`}
        />
      ))}
    </div>
  );
}
