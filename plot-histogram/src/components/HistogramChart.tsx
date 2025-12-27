import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import type { HistogramDataPoint } from '../types';

interface HistogramChartProps {
  data: HistogramDataPoint[];
}

export function HistogramChart({ data }: HistogramChartProps) {
  return (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart
        data={data}
        margin={{ top: 20, right: 40, left: 80, bottom: 40 }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis
          dataKey="number"
          label={{
            value: 'Number (1-10)',
            position: 'insideBottom',
            offset: -10,
          }}
          domain={[0.5, 10.5]}
          ticks={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]}
          type="number"
          scale="linear"
        />
        <YAxis
          label={{ value: 'Frequency', angle: -90, position: 'insideLeft' }}
          allowDecimals={false}
        />
        <Tooltip />
        <Bar dataKey="frequency" fill="#8884d8" maxBarSize={60} />
      </BarChart>
    </ResponsiveContainer>
  );
}
