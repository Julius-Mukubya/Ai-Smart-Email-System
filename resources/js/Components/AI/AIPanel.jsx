import React, { useState } from 'react';
import AIChatMessage from './AIChatMessage';

const AIPanel = ({ 
    isOpen = true,
    onToggle = null,
    onMaximize = null,
    activeEmail = null,
    className = ""
}) => {
    const [messages, setMessages] = useState([
        {
            id: 1,
            type: 'ai',
            content: 'Hi! I can help you with email management, drafting replies, and analyzing your messages. How can I assist you today?',
            timestamp: new Date().toLocaleTimeString()
        }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);

    const handleSendMessage = () => {
        if (!inputValue.trim()) return;

        // Add user message
        const userMessage = {
            id: Date.now(),
            type: 'user',
            content: inputValue,
            timestamp: new Date().toLocaleTimeString()
        };

        setMessages(prev => [...prev, userMessage]);
        setInputValue('');
        setIsTyping(true);

        // Simulate AI response
        setTimeout(() => {
            const aiResponse = {
                id: Date.now() + 1,
                type: 'ai',
                content: getAIResponse(inputValue),
                timestamp: new Date().toLocaleTimeString()
            };
            setMessages(prev => [...prev, aiResponse]);
            setIsTyping(false);
        }, 1500);
    };

    const getAIResponse = (userInput) => {
        const input = userInput.toLowerCase();
        if (input.includes('reply') || input.includes('respond')) {
            return "I can help you draft a reply! Based on the email content, here's a suggested response structure. Would you like me to write a formal or casual reply?";
        } else if (input.includes('summary') || input.includes('summarize')) {
            return "I can summarize your emails for you. Would you like a summary of today's emails, or a specific conversation thread?";
        } else if (input.includes('schedule') || input.includes('meeting')) {
            return "I can help you schedule meetings and manage calendar invites. What would you like to schedule?";
        } else {
            return "I understand you need help with that. Let me analyze your request and provide the best assistance possible.";
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    return (
        <div className={`w-80 bg-white border-l border-gray-200 flex flex-col ${className}`}>
            {/* AI Panel Header */}
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full flex items-center justify-center">
                        <i className="fas fa-magic-wand-sparkles text-white text-sm"></i>
                    </div>
                    <div>
                        <h3 className="font-semibold text-gray-900">AI Assistant</h3>
                        <p className="text-xs text-gray-500">Always ready to help</p>
                    </div>
                </div>
                <div className="flex items-center gap-1">
                    {/* Maximize Button */}
                    <button
                        onClick={onMaximize}
                        className="p-1 text-gray-400 hover:text-gray-600 rounded"
                        title="Maximize"
                    >
                        <i className="fas fa-expand text-sm"></i>
                    </button>
                    {/* Close Button */}
                    {onToggle && (
                        <button
                            onClick={onToggle}
                            className="p-1 text-gray-400 hover:text-gray-600 rounded"
                            title="Close"
                        >
                            <i className="fas fa-times text-sm"></i>
                        </button>
                    )}
                </div>
            </div>

            {/* Quick Actions */}
            <div className="p-4 border-b border-gray-200">
                <h4 className="text-sm font-medium text-gray-700 mb-3">Quick Actions</h4>
                <div className="space-y-2">
                    <button className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg flex items-center gap-2">
                        <i className="fas fa-reply text-indigo-500"></i>
                        Draft Reply
                    </button>
                    <button className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg flex items-center gap-2">
                        <i className="fas fa-list text-green-500"></i>
                        Summarize Thread
                    </button>
                    <button className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg flex items-center gap-2">
                        <i className="fas fa-calendar text-blue-500"></i>
                        Schedule Meeting
                    </button>
                    <button className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg flex items-center gap-2">
                        <i className="fas fa-language text-purple-500"></i>
                        Translate
                    </button>
                </div>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((message) => (
                    <AIChatMessage 
                        key={message.id}
                        message={message}
                    />
                ))}
                
                {isTyping && (
                    <div className="flex items-center gap-2 text-gray-500">
                        <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full flex items-center justify-center">
                            <i className="fas fa-magic-wand-sparkles text-white text-xs"></i>
                        </div>
                        <div className="flex gap-1">
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        </div>
                    </div>
                )}
            </div>

            {/* Chat Input */}
            <div className="p-4 border-t border-gray-200">
                <div className="flex gap-2">
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Ask AI anything..."
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm"
                    />
                    <button
                        onClick={handleSendMessage}
                        disabled={!inputValue.trim()}
                        className="px-3 py-2 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-lg hover:from-purple-600 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                    >
                        <i className="fas fa-paper-plane text-sm"></i>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AIPanel;