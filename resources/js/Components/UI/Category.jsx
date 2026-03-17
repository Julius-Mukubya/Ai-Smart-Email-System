import React from 'react';

const Category = ({ 
    icon = null,
    name = null,
    count = 0,
    isActive = false,
    onClick = null,
    className = ""
}) => {
    const baseClasses = "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200 cursor-pointer";
    
    const activeClasses = isActive 
        ? "bg-indigo-50 text-indigo-700 border border-indigo-200" 
        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900 border border-transparent";

    return (
        <div
            onClick={onClick}
            className={`${baseClasses} ${activeClasses} ${className}`}
        >
            {icon && (
                <i className={`${icon} w-5 text-center ${isActive ? 'text-indigo-600' : 'text-gray-500'}`}></i>
            )}
            
            {name && (
                <span className="flex-1 text-left">{name}</span>
            )}
            
            <span className={`px-2 py-1 text-xs rounded-full font-medium ${
                isActive 
                    ? 'bg-indigo-100 text-indigo-700' 
                    : 'bg-gray-100 text-gray-600'
            }`}>
                {count}
            </span>
        </div>
    );
};

export default Category;