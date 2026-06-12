interface GrainOverlayProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export function GrainOverlay({ variant = 'light', className = '' }: GrainOverlayProps) {
  return (
    <div
      className={`grain-layer ${variant === 'dark' ? 'on-dark' : ''} ${className}`}
      aria-hidden="true"
    />
  );
}
