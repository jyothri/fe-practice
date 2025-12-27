# Number Frequency Histogram

An interactive React application that fetches random numbers from an API and displays their frequency distribution as a histogram.

## Overview

This application retrieves 200 random numbers (ranging from 1 to 10) from the Random.org API and visualizes their frequency distribution using an interactive bar chart. Users can refresh the data to fetch new random numbers and update the histogram.

## Features

- Fetches 200 random numbers (1-10) from Random.org API
- Interactive histogram visualization with Recharts
- Properly labeled X-axis (numbers 1-10) and Y-axis (frequency counts)
- Refresh button to fetch new data
- Loading states with animated spinner
- Error handling with retry functionality
- Responsive design for mobile and desktop
- TypeScript for type safety
- Clean, modern UI

## Technology Stack

- **React 18**: UI library
- **TypeScript**: Type-safe JavaScript
- **Vite**: Fast build tool and dev server
- **Recharts**: React charting library for the histogram
- **CSS**: Custom styling

## Project Structure

```
plot-histogram/
├── src/
│   ├── components/
│   │   ├── HistogramChart.tsx      # Recharts bar chart component
│   │   ├── RefreshButton.tsx       # Refresh button with loading state
│   │   └── ErrorDisplay.tsx        # Error message display
│   ├── hooks/
│   │   └── useRandomNumbers.ts     # Custom hook for data fetching
│   ├── utils/
│   │   └── processHistogramData.ts # Data transformation utility
│   ├── types/
│   │   └── index.ts                # TypeScript type definitions
│   ├── App.tsx                     # Root component
│   ├── App.css                     # Application styles
│   └── index.css                   # Global styles
├── package.json
└── vite.config.ts
```

## Setup Instructions

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   cd plot-histogram
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Run the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173/`

### Build

Build for production:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

The preview will be available at `http://localhost:4173/`

### Type Checking

Run TypeScript type checking:
```bash
npx tsc --noEmit
```

## How It Works

### Data Flow

1. **Fetch**: On mount and when refresh is clicked, the app fetches data from:
   ```
   https://www.random.org/integers/?num=200&min=1&max=10&col=1&base=10&format=plain&rnd=new
   ```

2. **Parse**: The plain text response (newline-separated numbers) is parsed into an array of numbers

3. **Process**: Numbers are counted to calculate frequency for each value (1-10)

4. **Transform**: Data is formatted for Recharts:
   ```typescript
   [
     { number: 1, frequency: 18 },
     { number: 2, frequency: 22 },
     // ...
   ]
   ```

5. **Render**: The histogram displays bars for each number with their frequencies

### Key Components

#### App Component
Main component that orchestrates the application:
- Uses `useRandomNumbers` hook for data fetching
- Processes data with `processHistogramData` utility
- Handles conditional rendering (loading, error, success states)

#### useRandomNumbers Hook
Custom hook that handles API interaction:
- Fetches data from Random.org API
- Manages loading, error, and data states
- Provides `refetch` function for manual refresh
- Implements 10-second timeout
- Parses plain text response

#### HistogramChart Component
Renders the bar chart using Recharts:
- X-axis: Numbers 1-10
- Y-axis: Frequency counts
- Responsive container
- Interactive tooltips

## API Information

The application uses the Random.org Integer Generator API:
- **Endpoint**: `https://www.random.org/integers/`
- **Parameters**:
  - `num=200`: Generate 200 numbers
  - `min=1`: Minimum value is 1
  - `max=10`: Maximum value is 10
  - `col=1`: One column
  - `base=10`: Decimal numbers
  - `format=plain`: Plain text format
  - `rnd=new`: Generate new random sequence

## Browser Support

The application works in all modern browsers that support:
- ES6+
- Fetch API
- CSS Grid and Flexbox

## License

MIT
