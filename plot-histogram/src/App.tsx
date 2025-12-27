import { useMemo } from 'react';
import { useRandomNumbers } from './hooks/useRandomNumbers';
import { processHistogramData } from './utils/processHistogramData';
import { HistogramChart } from './components/HistogramChart';
import { RefreshButton } from './components/RefreshButton';
import { ErrorDisplay } from './components/ErrorDisplay';
import './App.css';

function App() {
  const { data, loading, error, refetch } = useRandomNumbers();

  const histogramData = useMemo(() => {
    return processHistogramData(data);
  }, [data]);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Number Frequency Histogram</h1>
        <p>Displaying the frequency distribution of 200 random numbers (1-10)</p>
      </header>

      <main className="app-main">
        {loading && !data.length && (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Loading data...</p>
          </div>
        )}

        {error && (
          <ErrorDisplay message={error} onRetry={refetch} />
        )}

        {!error && data.length > 0 && (
          <>
            <div className="chart-container">
              <HistogramChart data={histogramData} />
            </div>
            <div className="controls">
              <RefreshButton onClick={refetch} loading={loading} />
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default App;
