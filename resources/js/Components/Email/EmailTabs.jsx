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
        <div 
            className={`h-12 border-b border-gray-200 ${className}`}
            style={{ width: '100%', maxWidth: '100%', overflow: 'hidden' }}
        >
            <div 
                className="flex overflow-x-auto scrollbar-hide h-full"
                style={{ width: '100%', maxWidth: '100%' }}
            >
                {openEmails.map((email) => {
                    const isActive = activeEmailId === email.id;
                    return (
                        <div
                            key={email.id}
                            onClick={() => handleTabClick(email)}
                            className={`
                                flex items-center gap-2 px-3 py-2 cursor-pointer border-r border-gray-200 
                                transition-colors duration-150 flex-shrink-0
                                ${isActive 
                                    ? 'bg-indigo-50 text-indigo-700 border-b-2 border-indigo-600' 
                                    : 'bg-white hover:bg-gray-50 text-gray-700'
                                }
                            `}
                            style={{ 
                                minWidth: openEmails.length > 4 ? '120px' : '160px',
                                maxWidth: openEmails.length > 4 ? '120px' : '160px'
                            }}
                        >
                            {/* Email Subject (truncated) */}
                            <span 
                                className="truncate text-sm font-medium flex-1"
                                style={{ 
                                    maxWidth: openEmails.length > 4 ? '60px' : '100px'
                                }}
                            >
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