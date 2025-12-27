interface RefreshButtonProps {
  onClick: () => void;
  loading: boolean;
}

export function RefreshButton({ onClick, loading }: RefreshButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      className="refresh-button"
      aria-label="Refresh histogram data"
    >
      {loading ? 'Loading...' : 'Refresh Data'}
    </button>
  );
}
