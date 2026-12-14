import { forwardRef, useId } from 'react';

const Input = forwardRef(
  ({ label, error, type = 'text', id, className = '', ...props }, ref) => {
    const generatedId = useId();
    const inputId = id || generatedId;
    
    return (
      <div className="w-full">
        {label && (
          <label htmlFor={inputId} className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
            {label}
          </label>
        )}
        <input
          id={inputId}
          ref={ref}
          type={type}
          className={`w-full px-4 py-3.5 rounded-xl border-2 bg-slate-50 dark:bg-[#0F172A] text-slate-900 dark:text-white placeholder-slate-400 font-medium transition-all duration-300 ${
            error
              ? 'border-red-500 focus:ring-4 focus:ring-red-500/20'
              : 'border-transparent focus:border-blue-500 focus:bg-white dark:focus:bg-[#0B1120] focus:ring-4 focus:ring-blue-500/20 shadow-inner'
          } ${className}`}
          {...props}
        />
        {error && <p className="mt-1.5 text-xs font-bold text-red-500">{error.message || error}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';
export default Input;