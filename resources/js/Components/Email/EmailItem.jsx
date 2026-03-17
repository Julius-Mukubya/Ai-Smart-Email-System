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
        hasAttachment = false,
        aiSummary = null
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
        <div className={`flex flex-col ${stateClasses} ${className}`}>
            {/* Main Email Row */}
            <div
                onClick={handleClick}
                className={`flex flex-col gap-3 p-4 border-b border-gray-100 cursor-pointer transition-colors duration-150`}
            >
                {/* Top Row: Checkbox, Avatar, Sender Name, Time, Actions */}
                <div className="flex items-center gap-3">
                    {/* Checkbox */}
                    <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={handleSelect}
                        className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                    />

                    {/* Sender Avatar */}
                    <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-white text-xs font-medium flex-shrink-0">
                        {sender.avatar ? (
                            <img 
                                src={sender.avatar} 
                                alt={sender.name}
                                className="w-8 h-8 rounded-full object-cover"
                            />
                        ) : (
                            getInitials(sender.name)
                        )}
                    </div>

                    {/* Sender Name */}
                    <span className={`truncate ${readClasses} flex-1`}>
                        {sender.name}
                    </span>

                    {/* Right Side Actions */}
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

                        {/* Unread Indicator */}
                        {!isRead && (
                            <div className="w-2 h-2 bg-indigo-600 rounded-full flex-shrink-0"></div>
                        )}
                    </div>
                </div>

                {/* Subject - Full Width */}
                <div className={`text-sm mb-1 ${readClasses} pl-0`}>
                    {subject}
                </div>

                {/* Preview - Full Width */}
                <div className="text-sm text-gray-500 pl-0">
                    {preview}
                </div>
            </div>

            {/* AI Summary - Full Width Row */}
            {aiSummary && (
                <div className="px-4 pb-4">
                    <div className="flex items-center gap-2 mb-2">
                        <i className="fas fa-magic-wand-sparkles text-purple-600 text-xs"></i>
                        <span className="text-xs font-medium text-purple-700">AI Summary</span>
                    </div>
                    <div className="text-sm text-purple-800 bg-gradient-to-r from-purple-50 to-indigo-50 p-3 rounded-md border border-purple-100">
                        {aiSummary}
                    </div>
                </div>
            )}
        </div>
    );
};

export default EmailItem;