import { type ButtonHTMLAttributes } from 'react';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'link';
    size?: 'sm' | 'md' | 'lg' | 'icon';
    fullWidth?: boolean;
}

const Button =
    (
        {
            className = '',
            variant = 'primary',
            size = 'md',
            fullWidth = false,
            children,
            ...props
        }: ButtonProps
    ) => {
        const baseClass = 'btn';
        const variantClass = `btn--${variant}`;
        const sizeClass = `btn--${size}`;
        const widthClass = fullWidth ? 'btn--full-width' : '';

        const combinedClassName = [
            baseClass,
            variantClass,
            sizeClass,
            widthClass,
            className,
        ]
            .filter(Boolean)
            .join(' ');

        return (
            <button className={combinedClassName} {...props}>
                {children}
            </button>
        );
    }


Button.displayName = 'Button';

export default Button;
