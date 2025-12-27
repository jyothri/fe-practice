# Implementation Plan: Image Carousel Application

## Overview
Build a React/TypeScript image carousel that fetches images from Reddit's r/aww subreddit, displays them with auto-cycling (3-second intervals), and provides navigation controls with indicator dots.

## Technology Stack
- **Build Tool**: Vite (fast HMR, excellent TypeScript support)
- **Framework**: React 19 + TypeScript
- **Styling**: Plain CSS with transitions
- **API**: Reddit JSON endpoint

## Requirements Summary
- Fetch images from: `https://www.reddit.com/r/aww/top/.json?t=all`
- Display first 5 valid images
- Auto-cycle every 3 seconds
- Pause auto-cycle on hover
- Navigation: Previous/Next buttons
- Indicator circles (click to jump to image)
- Circular loop (last → first)
- Smooth transitions between images
- Loading states and error handling
- Keyboard navigation (arrow keys)

## Architecture

### Component Structure
```
App (Root)
├── Carousel (Main container)
│   ├── CarouselImage (Individual images with loading)
│   ├── NavigationButton (Prev/Next)
│   └── ImageIndicators (Circle dots)
├── LoadingSpinner
└── ErrorDisplay
```

### State Management
**useRedditImages Hook:**
- `images: CarouselImage[]` - Filtered image data
- `loading: boolean` - Fetch loading state
- `error: string | null` - Error state

**useCarousel Hook:**
- `currentIndex: number` - Active image index
- `isPlaying: boolean` - Auto-cycle state
- Methods: `goToNext()`, `goToPrevious()`, `goToIndex()`, `pause()`, `resume()`

**useKeyboardNavigation Hook:**
- Listens for ArrowLeft/ArrowRight keys
- Calls navigation methods

## File Structure
```
image-carousel/
├── package.json                     # Dependencies (React 19, TypeScript, Vite)
├── vite.config.ts                   # Vite configuration
├── tsconfig.json                    # TypeScript config
├── index.html                       # Entry HTML
├── src/
│   ├── main.tsx                     # App entry point
│   ├── App.tsx                      # Root component
│   ├── App.css                      # Main styles
│   ├── index.css                    # Global styles
│   ├── components/
│   │   ├── Carousel.tsx             # Main carousel orchestration
│   │   ├── CarouselImage.tsx        # Image display with loading
│   │   ├── NavigationButton.tsx     # Prev/Next buttons
│   │   ├── ImageIndicators.tsx      # Dot indicators
│   │   ├── LoadingSpinner.tsx       # Loading UI
│   │   └── ErrorDisplay.tsx         # Error UI
│   ├── hooks/
│   │   ├── useRedditImages.ts       # Fetch Reddit images
│   │   ├── useCarousel.ts           # Carousel state & auto-cycle
│   │   └── useKeyboardNavigation.ts # Arrow key support
│   ├── utils/
│   │   ├── filterImages.ts          # Extract valid images from Reddit
│   │   └── imageValidator.ts        # Validate image URLs
│   └── types/
│       └── index.ts                 # TypeScript interfaces
```

## Data Flow

### 1. Fetch & Filter Images
```
Reddit API → useRedditImages → filterImages → First 5 valid images
```

**Filtering Logic:**
- Extract `data.children[]` array from response
- Filter out: videos (`is_video: true`), non-images (`post_hint !== 'image'`)
- Validate URL patterns (i.redd.it, i.imgur.com, image extensions)
- Use `url_overridden_by_dest` or fallback to `url`
- Limit to first 5 valid images

### 2. Carousel State Management
```
useCarousel → Auto-cycle timer (3s) → Update currentIndex → Trigger re-render
```

**Auto-Cycle Logic:**
- `setInterval` runs when `isPlaying: true`
- Increments `currentIndex` with modulo for circular loop
- Pauses on hover (`onMouseEnter` → `pause()`)
- Resumes on mouse leave (`onMouseLeave` → `resume()`)

### 3. User Interactions
```
User Action → Update currentIndex → Display new image
```

**Interactions:**
- Previous button → `goToPrevious()` → `(index - 1 + count) % count`
- Next button → `goToNext()` → `(index + 1) % count`
- Indicator click → `goToIndex(i)` → Set index directly
- Arrow keys → `useKeyboardNavigation` → Call navigation methods

## Implementation Steps

### Phase 1: Project Setup (Steps 1-4)
1. **Initialize Vite project**
   ```bash
   npm create vite@latest . -- --template react-ts
   npm install
   ```

2. **Verify development server**
   ```bash
   npm run dev
   ```

3. **Create directory structure**
   ```bash
   mkdir -p src/{components,hooks,utils,types}
   ```

4. **Clean up template files**
   - Remove default Vite template code from App.tsx
   - Update index.html title to "Image Carousel"

### Phase 2: Type Definitions & Utilities (Steps 5-8)

5. **Create `types/index.ts`**
   ```typescript
   export interface RedditPost {
     kind: string;
     data: {
       id: string;
       title: string;
       url_overridden_by_dest?: string;
       url?: string;
       is_video?: boolean;
       post_hint?: string;
     };
   }

   export interface RedditResponse {
     kind: string;
     data: {
       children: RedditPost[];
     };
   }

   export interface CarouselImage {
     id: string;
     url: string;
     title: string;
   }
   ```

6. **Create `utils/imageValidator.ts`**
   - Function: `isValidImageUrl(url: string): boolean`
   - Check for image domains: i.redd.it, i.imgur.com
   - Check for extensions: .jpg, .jpeg, .png, .gif, .webp
   - Return false for invalid URLs

7. **Create `utils/filterImages.ts`**
   - Function: `filterValidImages(posts: RedditPost[]): CarouselImage[]`
   - Filter out videos (`is_video: true`)
   - Filter by `post_hint === 'image'`
   - Validate URLs with `isValidImageUrl`
   - Map to `CarouselImage` interface
   - Extract `url_overridden_by_dest` or `url`

8. **Test utilities with sample data**
   - Verify filtering logic works correctly
   - Handle edge cases (missing fields, invalid URLs)

### Phase 3: Custom Hooks (Steps 9-11)

9. **Create `hooks/useRedditImages.ts`**
   ```typescript
   const API_URL = 'https://www.reddit.com/r/aww/top/.json?t=all';

   export function useRedditImages() {
     const [images, setImages] = useState<CarouselImage[]>([]);
     const [loading, setLoading] = useState(false);
     const [error, setError] = useState<string | null>(null);

     const fetchImages = useCallback(async () => {
       // Fetch with 10s timeout using AbortController
       // Parse JSON response
       // Filter with filterValidImages utility
       // Slice to first 5 images
       // Handle errors (network, timeout, no images)
     }, []);

     useEffect(() => { fetchImages(); }, [fetchImages]);

     return { images, loading, error, refetch: fetchImages };
   }
   ```

10. **Create `hooks/useCarousel.ts`**
    ```typescript
    export function useCarousel(imageCount: number, interval = 3000) {
      const [currentIndex, setCurrentIndex] = useState(0);
      const [isPlaying, setIsPlaying] = useState(true);
      const timerRef = useRef<NodeJS.Timeout | null>(null);

      // Auto-cycle effect with setInterval
      useEffect(() => {
        if (!isPlaying || imageCount === 0) {
          if (timerRef.current) clearInterval(timerRef.current);
          return;
        }

        timerRef.current = setInterval(() => {
          setCurrentIndex((prev) => (prev + 1) % imageCount);
        }, interval);

        return () => {
          if (timerRef.current) clearInterval(timerRef.current);
        };
      }, [isPlaying, imageCount, interval]);

      // Navigation methods with circular logic
      const goToNext = () => setCurrentIndex((prev) => (prev + 1) % imageCount);
      const goToPrevious = () => setCurrentIndex((prev) => (prev - 1 + imageCount) % imageCount);
      const goToIndex = (index: number) => setCurrentIndex(index);
      const pause = () => setIsPlaying(false);
      const resume = () => setIsPlaying(true);

      return { currentIndex, isPlaying, goToNext, goToPrevious, goToIndex, pause, resume };
    }
    ```

11. **Create `hooks/useKeyboardNavigation.ts`**
    ```typescript
    export function useKeyboardNavigation(
      goToNext: () => void,
      goToPrevious: () => void
    ) {
      useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
          if (e.key === 'ArrowLeft') goToPrevious();
          if (e.key === 'ArrowRight') goToNext();
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
      }, [goToNext, goToPrevious]);
    }
    ```

### Phase 4: UI Components (Steps 12-17)

12. **Create `components/LoadingSpinner.tsx`**
    - Simple CSS spinner with rotation animation
    - Reuse pattern from plot-histogram project

13. **Create `components/ErrorDisplay.tsx`**
    - Display error message
    - Retry button that calls `onRetry` prop
    - Reuse pattern from plot-histogram project

14. **Create `components/CarouselImage.tsx`**
    ```typescript
    interface CarouselImageProps {
      image: CarouselImage;
      isActive: boolean;
    }

    export function CarouselImage({ image, isActive }: CarouselImageProps) {
      const [imageLoaded, setImageLoaded] = useState(false);
      const [imageError, setImageError] = useState(false);

      return (
        <div className={`carousel-image ${isActive ? 'active' : ''}`}>
          {!imageLoaded && !imageError && <LoadingSpinner />}
          {imageError && <div className="image-error">Failed to load</div>}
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
    ```
    - Fade transition CSS: `opacity: 0` → `opacity: 1` when active
    - Position absolute for stacking images

15. **Create `components/NavigationButton.tsx`**
    ```typescript
    interface NavigationButtonProps {
      direction: 'prev' | 'next';
      onClick: () => void;
      ariaLabel: string;
    }

    export function NavigationButton({ direction, onClick, ariaLabel }: NavigationButtonProps) {
      return (
        <button
          className={`nav-button nav-button-${direction}`}
          onClick={onClick}
          aria-label={ariaLabel}
        >
          {direction === 'prev' ? '←' : '→'}
        </button>
      );
    }
    ```

16. **Create `components/ImageIndicators.tsx`**
    ```typescript
    interface ImageIndicatorsProps {
      count: number;
      activeIndex: number;
      onIndicatorClick: (index: number) => void;
    }

    export function ImageIndicators({ count, activeIndex, onIndicatorClick }: ImageIndicatorsProps) {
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
    ```

17. **Create `components/Carousel.tsx`**
    ```typescript
    interface CarouselProps {
      images: CarouselImage[];
    }

    export function Carousel({ images }: CarouselProps) {
      const { currentIndex, goToNext, goToPrevious, goToIndex, pause, resume }
        = useCarousel(images.length);

      useKeyboardNavigation(goToNext, goToPrevious);

      return (
        <div
          className="carousel"
          onMouseEnter={pause}
          onMouseLeave={resume}
        >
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
    ```

### Phase 5: Main Application (Steps 18-19)

18. **Create `App.tsx`**
    ```typescript
    function App() {
      const { images, loading, error, refetch } = useRedditImages();

      return (
        <div className="app">
          <header className="app-header">
            <h1>Image Carousel</h1>
            <p>Cute animals from r/aww</p>
          </header>

          <main className="app-main">
            {loading && <LoadingSpinner />}
            {error && <ErrorDisplay message={error} onRetry={refetch} />}
            {!loading && !error && images.length > 0 && (
              <Carousel images={images} />
            )}
          </main>
        </div>
      );
    }
    ```

19. **Create `main.tsx`**
    - Import React, ReactDOM, App
    - Render with StrictMode
    - Import index.css

### Phase 6: Styling (Steps 20-21)

20. **Create `index.css`**
    - CSS reset (`* { box-sizing: border-box; }`)
    - Base styles (font, colors, body)
    - Button focus states

21. **Create `App.css`**
    ```css
    /* Layout */
    .app { max-width: 1200px; margin: 0 auto; padding: 2rem; }
    .app-header { text-align: center; margin-bottom: 2rem; }

    /* Carousel */
    .carousel {
      position: relative;
      max-width: 800px;
      margin: 0 auto;
    }

    .carousel-viewport {
      position: relative;
      width: 100%;
      aspect-ratio: 16 / 9;
      overflow: hidden;
      border-radius: 8px;
      background: #f5f5f5;
    }

    /* Images with fade transition */
    .carousel-image {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      opacity: 0;
      transition: opacity 0.5s ease-in-out;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .carousel-image.active {
      opacity: 1;
      position: relative;
    }

    .carousel-image img {
      max-width: 100%;
      max-height: 100%;
      object-fit: contain;
    }

    /* Controls */
    .carousel-controls {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 1.5rem;
    }

    .nav-button {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      background: #646cff;
      color: white;
      border: none;
      font-size: 1.5rem;
      cursor: pointer;
      transition: all 0.2s;
    }

    .nav-button:hover { background: #535bf2; transform: scale(1.1); }

    /* Indicators */
    .indicators { display: flex; gap: 0.5rem; }

    .indicator-dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      border: 2px solid #646cff;
      background: transparent;
      cursor: pointer;
      transition: all 0.2s;
      padding: 0;
    }

    .indicator-dot.active {
      background: #646cff;
      transform: scale(1.2);
    }

    /* Loading & Error */
    .loading-spinner { /* CSS spinner animation */ }
    .error-display { /* Error UI styling */ }
    ```

### Phase 7: Testing & Polish (Steps 22-24)

22. **Test all features**
    - Auto-cycling (3-second intervals)
    - Pause on hover, resume on leave
    - Previous/Next buttons
    - Indicator clicks
    - Keyboard navigation (arrows)
    - Circular loop (last → first, first → last)
    - Image loading states
    - Error handling (network failures)

23. **Refinement**
    - Adjust transition timing if needed
    - Ensure accessibility (ARIA labels, keyboard nav)
    - Test responsive design on mobile
    - Handle edge cases (< 5 images, failed loads)

24. **Create README.md**
    - Project description
    - Setup instructions
    - Features list
    - Tech stack
    - Development commands

## Key Technical Decisions

### Why CSS Fade Transition?
- **Simple**: Just opacity change, easy to implement
- **Performance**: GPU-accelerated, smooth
- **Loading-friendly**: Each image loads independently
- **No complex calculations**: No transform offsets

### Why Three Custom Hooks?
- **Separation of concerns**: Each hook has single responsibility
- **Reusability**: Hooks can be used independently
- **Testability**: Easier to test isolated logic
- **Maintainability**: Clear boundaries between features

### Auto-Cycle Implementation
- **setInterval** over requestAnimationFrame for precise timing
- **useRef** for timer to avoid stale closures
- **Cleanup** on every effect re-run prevents memory leaks
- **Modulo arithmetic** for circular navigation

## Edge Cases & Error Handling

### 1. No Valid Images After Filtering
- Throw error in `useRedditImages`
- Display: "No valid images found"
- Provide retry button

### 2. Fewer Than 5 Images
- Accept 1-5 images gracefully
- Carousel still functions normally
- Indicators show correct count

### 3. Image Load Failures
- Each `CarouselImage` tracks own load state
- Show placeholder or error message
- Don't crash carousel

### 4. Reddit API Failures
- Network timeout (10s with AbortController)
- Non-200 responses
- Invalid JSON
- All handled with try/catch in hook

### 5. Rapid User Interactions
- State updates are batched by React
- No special debouncing needed
- Auto-play continues unless paused

## Success Criteria
- ✅ Fetches images from Reddit API
- ✅ Displays 5 valid images (or fewer if available)
- ✅ Auto-cycles every 3 seconds
- ✅ Pauses on hover, resumes on leave
- ✅ Previous/Next buttons work
- ✅ Indicator circles show current image
- ✅ Clicking indicator jumps to that image
- ✅ Circular loop (wraps around)
- ✅ Smooth fade transitions
- ✅ Loading states shown
- ✅ Errors handled gracefully
- ✅ Keyboard navigation (arrows)
- ✅ TypeScript with no errors
- ✅ Responsive design

## Critical Files to Implement

1. **src/hooks/useRedditImages.ts** - Fetches and filters Reddit images, core data logic
2. **src/hooks/useCarousel.ts** - Carousel state, auto-cycle timer, navigation methods
3. **src/components/Carousel.tsx** - Main orchestration, hover handlers, composition
4. **src/utils/filterImages.ts** - Extract valid images from Reddit API response
5. **src/App.tsx** - Root component with loading/error/success states
