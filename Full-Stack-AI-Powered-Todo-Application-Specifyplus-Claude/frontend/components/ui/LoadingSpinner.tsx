/**
 * LoadingSpinner Component
 *
 * Modern loading spinner with gradient and size variants
 */

interface LoadingSpinnerProps {
  /** Size variant: sm (16px), md (24px), lg (32px) */
  size?: 'sm' | 'md' | 'lg';
  /** Optional className for additional styling */
  className?: string;
}

export default function LoadingSpinner({ size = 'md', className = '' }: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'w-4 h-4 border-2',
    md: 'w-6 h-6 border-3',
    lg: 'w-10 h-10 border-4',
  };

  return (
    <div
      className={`${sizeClasses[size]} border-neutral-200 border-t-primary-600 rounded-full animate-spin ${className}`}
      role="status"
      aria-label="Loading"
    >
      <span className="sr-only">Loading...</span>
    </div>
  );
}
