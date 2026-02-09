/**
 * Input Component
 *
 * Modern input field with label, error display, character count, and smooth animations
 */

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement> {
  /** Input label */
  label: string;
  /** Error message to display */
  error?: string;
  /** Maximum character count (shows counter if provided) */
  maxLength?: number;
  /** Current value length (for character counter) */
  valueLength?: number;
  /** Use textarea instead of input */
  multiline?: boolean;
  /** Number of rows for textarea */
  rows?: number;
}

export default function Input({
  label,
  error,
  maxLength,
  valueLength,
  multiline = false,
  rows = 3,
  className = '',
  id,
  ...props
}: InputProps) {
  const inputId = id || label.toLowerCase().replace(/\s+/g, '-');

  const baseClasses = 'w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-1 transition-all duration-200 bg-white';
  const stateClasses = error
    ? 'border-error-500 focus:ring-error-500 focus:border-error-500'
    : 'border-neutral-200 focus:ring-primary-500 focus:border-primary-500 hover:border-neutral-300';

  const InputElement = multiline ? 'textarea' : 'input';

  return (
    <div className="w-full">
      <label htmlFor={inputId} className="block text-sm font-semibold text-neutral-700 mb-2">
        {label}
      </label>
      <InputElement
        id={inputId}
        className={`${baseClasses} ${stateClasses} ${className}`}
        maxLength={maxLength}
        rows={multiline ? rows : undefined}
        {...(props as any)}
      />
      <div className="flex justify-between items-center mt-2">
        {error && (
          <p className="text-sm text-error-600 font-medium" role="alert">
            {error}
          </p>
        )}
        {maxLength && valueLength !== undefined && (
          <p className={`text-xs ml-auto ${valueLength > maxLength ? 'text-error-600' : 'text-neutral-500'}`}>
            {valueLength}/{maxLength}
          </p>
        )}
      </div>
    </div>
  );
}
