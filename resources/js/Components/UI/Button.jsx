export default function Button({ 
    icon = null, 
    text = null, 
    textColor = null, 
    backgroundColor = null, 
    iconColor = null,
    className = '',
    onClick = null,
    variant = 'default',
    size = 'md',
    disabled = false
}) {
    // Variant-based styling
    const variants = {
        default: {
            bg: 'bg-white hover:bg-gray-50',
            text: 'text-gray-700',
            icon: 'text-gray-500',
            border: 'border border-gray-200'
        },
        primary: {
            bg: 'bg-indigo-600 hover:bg-indigo-700',
            text: 'text-white',
            icon: 'text-white',
            border: 'border border-indigo-600'
        },
        secondary: {
            bg: 'bg-gray-100 hover:bg-gray-200',
            text: 'text-gray-700',
            icon: 'text-gray-600',
            border: 'border border-gray-300'
        },
        success: {
            bg: 'bg-green-600 hover:bg-green-700',
            text: 'text-white',
            icon: 'text-white',
            border: 'border border-green-600'
        },
        danger: {
            bg: 'bg-red-600 hover:bg-red-700',
            text: 'text-white',
            icon: 'text-white',
            border: 'border border-red-600'
        },
        ghost: {
            bg: 'bg-transparent hover:bg-gray-50',
            text: 'text-gray-700',
            icon: 'text-gray-500',
            border: 'border-transparent'
        }
    };

    // Size-based styling
    const sizes = {
        sm: 'px-2 py-1 text-sm gap-1',
        md: 'px-3 py-2 text-sm gap-2',
        lg: 'px-4 py-3 text-base gap-3',
        xl: 'px-6 py-4 text-lg gap-4'
    };

    // Get variant styles
    const variantStyles = variants[variant] || variants.default;
    
    // Use custom colors if provided, otherwise use variant colors
    const finalBackgroundColor = backgroundColor || variantStyles.bg;
    const finalTextColor = textColor || variantStyles.text;
    const finalIconColor = iconColor || variantStyles.icon;
    
    // Build classes
    const baseClasses = `
        inline-flex items-center justify-center rounded-md font-medium
        transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500
        ${sizes[size]}
        ${finalBackgroundColor}
        ${variantStyles.border}
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        ${className}
    `.trim().replace(/\s+/g, ' ');

    const handleClick = (e) => {
        if (disabled || !onClick) return;
        onClick(e);
    };

    return (
        <button 
            className={baseClasses}
            onClick={handleClick}
            disabled={disabled}
        >
            {icon && (
                <i className={`${icon} ${finalIconColor}`}></i>
            )}
            {text && (
                <span className={finalTextColor}>{text}</span>
            )}
        </button>
    );
}