# Implementation Plan: Interactive Histogram Application

## Overview
Build a React/TypeScript application that fetches random numbers from an API and displays them in an interactive histogram with a refresh button.

## Technology Stack
- **Build Tool**: Vite (fast HMR, excellent TypeScript support)
- **Framework**: React 18 + TypeScript
- **Charting Library**: Recharts (React-first, excellent TypeScript support, perfect for bar charts)
- **Styling**: Plain CSS (simple, no extra dependencies needed)

## Architecture

### Component Structure
```
App (Root)
├── HistogramChart - Renders bar chart using Recharts
├── RefreshButton - Triggers data refetch
└── ErrorDisplay - Shows error messages
```

### State Management
Local component state using `useState` (sufficient for this simple app):
- `numbers: number[]` - Raw API data
- `histogramData: HistogramDataPoint[]` - Processed frequency data
- `loading: boolean` - Loading state
- `error: string | null` - Error state

### Custom Hook
`useRandomNumbers` - Encapsulates data fetching logic:
- Fetches from API on mount
- Parses plain text response (newline-separated numbers)
- Provides `refetch()` function for refresh button
- Handles loading and error states

## File Structure
```
plot-histogram/
├── src/
│   ├── App.tsx                        # Root component, state management
│   ├── App.css                        # Main styles
│   ├── components/
│   │   ├── HistogramChart.tsx         # Recharts bar chart
│   │   ├── RefreshButton.tsx          # Refresh button with loading state
│   │   └── ErrorDisplay.tsx           # Error message display
│   ├── hooks/
│   │   └── useRandomNumbers.ts        # Data fetching hook
│   ├── utils/
│   │   └── processHistogramData.ts    # Transform raw numbers to frequency map
│   └── types/
│       └── index.ts                   # TypeScript interfaces
```

## Data Flow

1. **Fetch**: API returns 200 numbers (1-10) as plain text, newline-separated
2. **Parse**: Split text by newlines, convert to number array
3. **Process**: Calculate frequency for each number 1-10
4. **Transform**: Convert to format for Recharts: `{ number: 1-10, frequency: count }`
5. **Render**: Display as bar chart with labeled axes

## Implementation Steps

### Phase 1: Project Setup
1. Initialize Vite with React-TypeScript template
2. Install Recharts: `npm install recharts @types/recharts`
3. Verify dev server runs

### Phase 2: Type Definitions & Utilities
4. Create `types/index.ts`:
   - `HistogramDataPoint { number: number; frequency: number }`
5. Create `utils/processHistogramData.ts`:
   - Parse API response text
   - Calculate frequency distribution for numbers 1-10
   - Convert to Recharts format

### Phase 3: Data Fetching
6. Create `hooks/useRandomNumbers.ts`:
   - Fetch from: `https://www.random.org/integers/?num=200&min=1&max=10&col=1&base=10&format=plain&rnd=new`
   - Handle loading, error, and success states
   - Return `{ data, loading, error, refetch }`

### Phase 4: Components
7. Create `HistogramChart.tsx`:
   - Use Recharts `BarChart`, `Bar`, `XAxis`, `YAxis`, `CartesianGrid`, `Tooltip`, `ResponsiveContainer`
   - X-axis: domain [1-10], label "Number (1-10)"
   - Y-axis: frequency counts, label "Frequency"
   - Blue bars with proper spacing
   - Responsive container (100% width, 400px height)

8. Create `RefreshButton.tsx`:
   - Button that calls `refetch()`
   - Disabled during loading
   - Shows loading indicator when fetching

9. Create `ErrorDisplay.tsx`:
   - Display error message
   - Simple retry option

### Phase 5: Main Application
10. Implement `App.tsx`:
    - Use `useRandomNumbers()` hook
    - Process data with `processHistogramData()`
    - Conditional rendering:
      - Loading → Show spinner/skeleton
      - Error → Show error component
      - Success → Show histogram + refresh button
    - Clean, centered layout

11. Style with `App.css` and `index.css`:
    - Centered container
    - Card/panel styling
    - Responsive design
    - Loading and error state styling

### Phase 6: Polish
12. Add loading spinner (CSS animation)
13. Improve error messages (network, invalid data, etc.)
14. Add accessibility (ARIA labels, keyboard nav)
15. Test responsive design on mobile

### Phase 7: Documentation
16. Update README.md with setup instructions

## Key Technical Decisions

### Why Recharts?
- **React-first**: Declarative API, easy to integrate
- **TypeScript**: Excellent type definitions
- **Simple**: Perfect for bar charts, no overcomplexity
- **Responsive**: Built-in responsive container
- **Maintained**: Active development, good docs

### Why Local State?
- Simple data flow, single source
- No prop drilling needed
- useState + custom hook is sufficient
- No need for Redux/Context/useReducer

### Data Processing Example
```typescript
// Transform [1,2,2,3,3,3,...] to:
// [{ number: 1, frequency: 20 }, { number: 2, frequency: 18 }, ...]

function processHistogramData(numbers: number[]): HistogramDataPoint[] {
  const frequencyMap = new Map<number, number>();

  // Initialize all numbers 1-10 with 0 frequency
  for (let i = 1; i <= 10; i++) {
    frequencyMap.set(i, 0);
  }

  // Count occurrences
  numbers.forEach(num => {
    frequencyMap.set(num, (frequencyMap.get(num) || 0) + 1);
  });

  // Convert to array format for Recharts
  return Array.from(frequencyMap.entries())
    .map(([number, frequency]) => ({ number, frequency }))
    .sort((a, b) => a.number - b.number);
}
```

## Error Handling
- Network failures (offline)
- API errors (non-200 status)
- Invalid response format
- Empty or malformed data
- Timeout (consider 10s timeout)

## Success Criteria
- ✅ Fetches 200 random numbers from API
- ✅ Displays histogram with frequencies for numbers 1-10
- ✅ X-axis labeled "Number (1-10)" with ticks 1-10
- ✅ Y-axis labeled "Frequency" with count values
- ✅ Refresh button fetches new data and updates chart
- ✅ Loading state during fetch
- ✅ Error handling with user-friendly messages
- ✅ Responsive design
- ✅ TypeScript with no errors

## Critical Files to Implement

1. **src/App.tsx** - Root component, orchestrates functionality
2. **src/hooks/useRandomNumbers.ts** - Data fetching and state management
3. **src/components/HistogramChart.tsx** - Recharts visualization
4. **src/utils/processHistogramData.ts** - Data transformation logic
5. **src/types/index.ts** - TypeScript type definitions
