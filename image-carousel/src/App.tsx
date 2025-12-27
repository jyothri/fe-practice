import { useRedditImages } from './hooks/useRedditImages';
import { Carousel } from './components/Carousel';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorDisplay } from './components/ErrorDisplay';
import './App.css';

function App() {
  const { images, loading, error, refetch } = useRedditImages();

  return (
    <div className="app">
      <header className="app-header">
        <h1>Image Carousel</h1>
        <p>Beautiful photography from Lorem Picsum</p>
      </header>

      <main className="app-main">
        {loading && <LoadingSpinner />}
        {error && <ErrorDisplay message={error} onRetry={refetch} />}
        {!loading && !error && images.length > 0 && <Carousel images={images} />}
      </main>
    </div>
  );
}

export default App;
