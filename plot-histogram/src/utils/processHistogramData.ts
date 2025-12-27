import type { HistogramDataPoint } from '../types';

export function processHistogramData(numbers: number[]): HistogramDataPoint[] {
  const frequencyMap = new Map<number, number>();

  // Initialize all numbers 1-10 with 0 frequency
  for (let i = 1; i <= 10; i++) {
    frequencyMap.set(i, 0);
  }

  // Count occurrences
  numbers.forEach((num) => {
    if (num >= 1 && num <= 10) {
      frequencyMap.set(num, (frequencyMap.get(num) || 0) + 1);
    }
  });

  // Convert to array format for Recharts
  return Array.from(frequencyMap.entries())
    .map(([number, frequency]) => ({ number, frequency }))
    .sort((a, b) => a.number - b.number);
}
