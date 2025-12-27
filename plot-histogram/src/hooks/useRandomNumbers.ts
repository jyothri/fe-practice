import { useState, useEffect, useCallback } from 'react';

const API_URL =
  'https://www.random.org/integers/?num=200&min=1&max=10&col=1&base=10&format=plain&rnd=new';

interface UseRandomNumbersReturn {
  data: number[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export function useRandomNumbers(): UseRandomNumbersReturn {
  const [data, setData] = useState<number[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchNumbers = useCallback(async () => {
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
        throw new Error(`Failed to fetch data: ${response.status}`);
      }

      const text = await response.text();
      const numbers = text
        .trim()
        .split('\n')
        .map((line) => parseInt(line.trim(), 10))
        .filter((num) => !isNaN(num));

      if (numbers.length === 0) {
        throw new Error('No valid numbers received from API');
      }

      setData(numbers);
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
    fetchNumbers();
  }, [fetchNumbers]);

  return { data, loading, error, refetch: fetchNumbers };
}
