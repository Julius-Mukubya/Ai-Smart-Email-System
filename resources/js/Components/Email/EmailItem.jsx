import React from 'react';

const EmailItem = ({ 
    email = {},
    isSelected = false,
    isActive = false,
    onClick = null,
    onSelect = null,
    className = ""
}) => {
    const {
        id,
        sender = { name: 'Unknown Sender', email: 'unknown@example.com', avatar: null },
        subject = 'No Subject',
        preview = 'No preview available',
        time = 'Unknown time',
        isRead = false,
        isStarred = false,
        hasAttachment = false
    } = email;

    const getInitials = (name) => {
        return name
            .split(' ')
            .map(word => word.charAt(0))
            .join('')
            .toUpperCase()
            .slice(0, 2);
    };

    const handleClick = () => {
        if (onClick) onClick(email);
    };

    const handleSelect = (e) => {
        e.stopPropagation();
        if (onSelect) onSelect(email, !isSelected);
    };

    const handleStar = (e) => {
        e.stopPropagation();
        console.log('Star clicked for email:', id);
    };

    const baseClasses = "flex items-center gap-3 p-4 border-b border-gray-100 cursor-pointer transition-colors duration-150";
    const stateClasses = isActive 
        ? "bg-indigo-50 border-indigo-200" 
        : isSelected 
            ? "bg-blue-50" 
            : "hover:bg-gray-50";
    
    const readClasses = isRead ? "text-gray-600" : "text-gray-900 font-medium";

    return (
        <div
            onClick={handleClick}
            className={`${baseClasses} ${stateClasses} ${className}`}
        >
            {/* Checkbox */}
            <input
                type="checkbox"
                checked={isSelected}
                onChange={handleSelect}
                className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
            />

            {/* Sender Avatar */}
            <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center text-white text-sm font-medium flex-shrink-0">
                {sender.avatar ? (
                    <img 
                        src={sender.avatar} 
                        alt={sender.name}
                        className="w-10 h-10 rounded-full object-cover"
                    />
                ) : (
                    getInitials(sender.name)
                )}
            </div>

            {/* Email Content */}
            <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2 min-w-0 flex-1">
                        <span className={`truncate ${readClasses}`}>
                            {sender.name}
                        </span>
                    </div>

                    <div className="flex items-center gap-2 flex-shrink-0">
                        {/* Attachment Indicator */}
                        {hasAttachment && (
                            <i className="fas fa-paperclip text-gray-400 text-xs"></i>
                        )}
                        
                        {/* Star */}
                        <button
                            onClick={handleStar}
                            className={`p-1 rounded hover:bg-gray-200 ${
                                isStarred ? 'text-yellow-500' : 'text-gray-300 hover:text-gray-500'
                            }`}
                        >
                            <i className={`fas fa-star text-xs ${isStarred ? '' : 'far'}`}></i>
                        </button>
                        
                        {/* Time */}
                        <span className="text-xs text-gray-500 ml-2">
                            {time}
                        </span>
                    </div>
                </div>

                {/* Subject */}
                <div className={`truncate text-sm mb-1 ${readClasses}`}>
                    {subject}
                </div>

                {/* Preview */}
                <div className="text-sm text-gray-500 truncate">
                    {preview}
                </div>
            </div>

            {/* Unread Indicator */}
            {!isRead && (
                <div className="w-2 h-2 bg-indigo-600 rounded-full flex-shrink-0"></div>
            )}
        </div>
    );
};

export default EmailItem;