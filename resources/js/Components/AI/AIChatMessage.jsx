import React from 'react';

const AIChatMessage = ({ 
    message = {},
    className = ""
}) => {
    const { type, content, timestamp } = message;
    const isAI = type === 'ai';

    return (
        <div className={`flex ${isAI ? 'justify-start' : 'justify-end'} ${className}`}>
            <div className={`flex gap-2 max-w-[85%] ${isAI ? 'flex-row' : 'flex-row-reverse'}`}>
                {/* Avatar */}
                <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                    isAI 
                        ? 'bg-gradient-to-r from-purple-500 to-indigo-600' 
                        : 'bg-gray-600'
                }`}>
                    {isAI ? (
                        <i className="fas fa-magic-wand-sparkles text-white text-xs"></i>
                    ) : (
                        <i className="fas fa-user text-white text-xs"></i>
                    )}
                </div>

                {/* Message Content */}
                <div className={`flex flex-col ${isAI ? 'items-start' : 'items-end'}`}>
                    <div className={`px-3 py-2 rounded-lg text-sm ${
                        isAI 
                            ? 'bg-gray-100 text-gray-800' 
                            : 'bg-indigo-600 text-white'
                    }`}>
                        <p className="whitespace-pre-wrap">{content}</p>
                    </div>
                    
                    {/* Timestamp */}
                    <span className="text-xs text-gray-400 mt-1 px-1">
                        {timestamp}
                    </span>
                    
                    {/* AI Message Actions */}
                    {isAI && (
                        <div className="flex gap-1 mt-2">
                            <button 
                                className="p-1 text-gray-400 hover:text-gray-600 rounded"
                                title="Copy message"
                            >
                                <i className="fas fa-copy text-xs"></i>
                            </button>
                            <button 
                                className="p-1 text-gray-400 hover:text-gray-600 rounded"
                                title="Thumbs up"
                            >
                                <i className="fas fa-thumbs-up text-xs"></i>
                            </button>
                            <button 
                                className="p-1 text-gray-400 hover:text-gray-600 rounded"
                                title="Thumbs down"
                            >
                                <i className="fas fa-thumbs-down text-xs"></i>
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AIChatMessage;