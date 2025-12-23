import { InputHTMLAttributes, forwardRef, ReactNode } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    icon?: ReactNode;
    rightElement?: ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ className = '', label, error, icon, rightElement, ...props }, ref) => {
        return (
            <div className="flex flex-col gap-2 w-full">
                {label && (
                    <label className="text-white text-sm font-medium leading-normal">
                        {label}
                    </label>
                )}
                <div className="relative">
                    {icon && (
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                            {icon}
                        </div>
                    )}
                    <input
                        ref={ref}
                        className={`
                            flex w-full min-w-0 rounded-lg text-white 
                            focus:outline-none focus:ring-2 focus:ring-primary/50 
                            border border-surface-highlight 
                            bg-surface-dark focus:border-primary 
                            h-12 placeholder:text-slate-500 
                            text-base font-normal leading-normal transition-all
                            ${icon ? 'pl-11' : 'pl-4'}
                            ${rightElement ? 'pr-12' : 'pr-4'}
                            ${error ? 'border-red-500 focus:ring-red-500/50' : ''}
                            ${className}
                        `}
                        {...props}
                    />
                    {rightElement && (
                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                            {rightElement}
                        </div>
                    )}
                </div>
                {error && (
                    <p className="text-red-500 text-xs">{error}</p>
                )}
            </div>
        );
    }
);

Input.displayName = 'Input';

