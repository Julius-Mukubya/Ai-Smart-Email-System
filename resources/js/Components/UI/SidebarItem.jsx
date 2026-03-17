import React from 'react';

const SidebarItem = ({ 
    icon = null, 
    text = null, 
    isActive = false, 
    badge = null,
    onClick = null,
    className = ""
}) => {
    const baseClasses = "w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200";
    
    const activeClasses = isActive 
        ? "bg-indigo-50 text-indigo-700 border-r-2 border-indigo-600" 
        : "text-gray-700 hover:bg-gray-50 hover:text-gray-900";

    return (
        <button
            onClick={onClick}
            className={`${baseClasses} ${activeClasses} ${className}`}
        >
            {icon && (
                <i className={`${icon} w-5 text-center ${isActive ? 'text-indigo-600' : 'text-gray-500'}`}></i>
            )}
            
            {text && (
                <span className="flex-1 text-left">{text}</span>
            )}
            
            {badge && (
                <span className={`px-2 py-1 text-xs rounded-full ${
                    isActive 
                        ? 'bg-indigo-100 text-indigo-700' 
                        : 'bg-gray-100 text-gray-600'
                }`}>
                    {badge}
                </span>
            )}
        </button>
    );
};

export default SidebarItem;