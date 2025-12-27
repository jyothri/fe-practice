interface NavigationButtonProps {
  direction: 'prev' | 'next';
  onClick: () => void;
  ariaLabel: string;
}

export function NavigationButton({
  direction,
  onClick,
  ariaLabel,
}: NavigationButtonProps) {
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
