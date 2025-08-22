'use client';

import { forwardRef } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
    'inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
    {
        variants: {
            variant: {
                primary: 'bg-primary text-white hover:bg-primaryDark shadow-lg hover:shadow-xl',
                secondary: 'bg-white text-primary border-2 border-primary hover:bg-primary hover:text-white shadow-lg hover:shadow-xl',
                ghost: 'hover:bg-surface hover:text-text',
                outline: 'border-2 border-gray-300 text-text hover:bg-surface hover:border-primary',
                destructive: 'bg-accent text-white hover:bg-accentLight shadow-lg hover:shadow-xl',
                success: 'bg-success text-white hover:bg-green-700 shadow-lg hover:shadow-xl',
                warning: 'bg-warning text-white hover:bg-orange-700 shadow-lg hover:shadow-xl',
                info: 'bg-info text-white hover:bg-blue-700 shadow-lg hover:shadow-xl',
            },
            size: {
                default: 'h-10 px-4 py-2',
                sm: 'h-8 px-3 text-xs',
                lg: 'h-12 px-8 text-base',
                icon: 'h-10 w-10',
            },
        },
        defaultVariants: {
            variant: 'primary',
            size: 'default',
        },
    }
);

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> { }

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, ...props }, ref) => {
        return (
            <button
                className={cn(buttonVariants({ variant, size, className }))}
                ref={ref}
                {...props}
            />
        );
    }
);
Button.displayName = 'Button';

export default Button;



