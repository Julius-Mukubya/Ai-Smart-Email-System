import React from 'react';

const EmailTabs = ({ 
    openEmails = [],
    activeEmailId = null,
    onTabClick = null,
    onTabClose = null,
    className = ""
}) => {
    const handleTabClick = (email) => {
        if (onTabClick) {
            onTabClick(email);
        }
    };

    const handleTabClose = (e, email) => {
        e.stopPropagation();
        if (onTabClose) {
            onTabClose(email);
        }
    };

    if (openEmails.length === 0) {
        return (
            <div className={`h-12 border-b border-gray-200 flex items-center px-4 ${className}`}>
                <span className="text-gray-500 text-sm">No emails open</span>
            </div>
        );
    }

    return (
        <div className={`h-12 border-b border-gray-200 flex items-center ${className}`}>
            <div className="flex overflow-x-auto">
                {openEmails.map((email) => {
                    const isActive = activeEmailId === email.id;
                    return (
                        <div
                            key={email.id}
                            onClick={() => handleTabClick(email)}
                            className={`
                                flex items-center gap-2 px-4 py-2 cursor-pointer border-r border-gray-200 
                                min-w-0 max-w-xs transition-colors duration-150
                                ${isActive 
                                    ? 'bg-indigo-50 text-indigo-700 border-b-2 border-indigo-600' 
                                    : 'bg-white hover:bg-gray-50 text-gray-700'
                                }
                            `}
                        >
                            {/* Email Subject (truncated) */}
                            <span className="truncate text-sm font-medium">
                                {email.subject}
                            </span>
                            
                            {/* Unread indicator */}
                            {!email.isRead && (
                                <div className="w-2 h-2 bg-indigo-600 rounded-full flex-shrink-0"></div>
                            )}
                            
                            {/* Close button */}
                            <button
                                onClick={(e) => handleTabClose(e, email)}
                                className="ml-1 p-1 rounded hover:bg-gray-200 flex-shrink-0"
                            >
                                <i className="fas fa-times text-xs text-gray-400 hover:text-gray-600"></i>
                            </button>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default EmailTabs;