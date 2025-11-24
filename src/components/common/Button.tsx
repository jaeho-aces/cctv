import React from 'react';
import clsx from 'clsx';
import '../../styles/index.css'; // Ensure variables are available

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    isLoading?: boolean;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({
    children,
    className,
    variant = 'primary',
    size = 'md',
    isLoading,
    leftIcon,
    rightIcon,
    disabled,
    ...props
}) => {
    // Since we are using vanilla CSS variables and not Tailwind (mostly), we should map these to our CSS classes or inline styles.
    // However, the project seems to have started with vanilla CSS.
    // Let's use the classes defined in our CSS but wrapped in this component.

    // Actually, let's define specific classes for this component in a new CSS file or reuse existing ones.
    // To keep it simple and consistent with the current "Vanilla CSS" approach:

    const getVariantClass = () => {
        switch (variant) {
            case 'primary': return 'btn-primary';
            case 'secondary': return 'btn-secondary';
            case 'danger': return 'btn-danger';
            case 'ghost': return 'btn-ghost';
            default: return 'btn-primary';
        }
    };

    const getSizeStyle = () => {
        switch (size) {
            case 'sm': return { padding: '0.25rem 0.5rem', fontSize: '0.875rem' };
            case 'lg': return { padding: '0.75rem 1.5rem', fontSize: '1.125rem' };
            default: return { padding: '0.5rem 1rem', fontSize: '1rem' }; // md
        }
    };

    return (
        <button
            className={clsx('action-btn', getVariantClass(), className)}
            style={{ ...getSizeStyle(), opacity: disabled || isLoading ? 0.7 : 1 }}
            disabled={disabled || isLoading}
            {...props}
        >
            {isLoading && <span className="mr-2">...</span>}
            {!isLoading && leftIcon && <span style={{ marginRight: '8px', display: 'flex' }}>{leftIcon}</span>}
            {children}
            {!isLoading && rightIcon && <span style={{ marginLeft: '8px', display: 'flex' }}>{rightIcon}</span>}
        </button>
    );
};

export default Button;
