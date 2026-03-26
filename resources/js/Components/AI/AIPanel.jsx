import React from 'react';
import AIChatMessage from './AIChatMessage';

const AIPanel = ({
    isOpen = true,
    onToggle = null,
    onMaximize = null,
    activeEmail = null,
    isMaximized = false,
    className = ""
}) => {
    const [messages, setMessages] = React.useState([
        {
            id: 1,
            type: 'ai',
            content: 'Hi! I can help you with email management, drafting replies, and analyzing your messages. How can I assist you today?',
            timestamp: new Date().toLocaleTimeString()
        }
    ]);
    const [inputValue, setInputValue] = React.useState('');
    const [isTyping, setIsTyping] = React.useState(false);
    const messagesEndRef = React.useRef(null);

    // Auto-scroll to bottom when messages change
    React.useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isTyping]);

    const sendMessage = async (text) => {
        if (!text.trim()) return;

        const userMessage = {
            id: Date.now(),
            type: 'user',
            content: text,
            timestamp: new Date().toLocaleTimeString()
        };

        setMessages(prev => [...prev, userMessage]);
        setInputValue('');
        setIsTyping(true);

        try {
            // Include active email context if available
            const payload = { message: text };
            if (activeEmail) {
                payload.context = `Subject: ${activeEmail.subject}\nFrom: ${activeEmail.sender?.name} <${activeEmail.sender?.email}>\nPreview: ${activeEmail.preview}`;
            }

            const response = await axios.post('/ai/chat', payload);

            setMessages(prev => [...prev, {
                id: Date.now() + 1,
                type: 'ai',
                content: response.data.reply,
                timestamp: new Date().toLocaleTimeString()
            }]);
        } catch (err) {
            setMessages(prev => [...prev, {
                id: Date.now() + 1,
                type: 'ai',
                content: 'Sorry, I\'m having trouble connecting right now. Please try again later.',
                timestamp: new Date().toLocaleTimeString()
            }]);
        } finally {
            setIsTyping(false);
        }
    };

    const handleSendMessage = () => sendMessage(inputValue);

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    const handleQuickAction = (action) => {
        const messages = {
            'draft-reply': activeEmail
                ? `Help me draft a reply to this email from ${activeEmail.sender?.name}: "${activeEmail.subject}"`
                : 'Help me draft a reply to this email',
            'summarize': activeEmail
                ? `Please summarize this email: Subject: "${activeEmail.subject}" - ${activeEmail.preview}`
                : 'Please summarize this email thread',
            'schedule': 'Help me schedule a meeting based on this email',
            'translate': 'Please translate this email to English',
        };
        const msg = messages[action];
        if (msg) sendMessage(msg);
    };

    return (
        <div className={`w-80 bg-white border-l border-gray-200 flex flex-col ${isMaximized ? 'w-full' : ''} ${className}`}>
            {/* AI Panel Header */}
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full flex items-center justify-center">
                        <i className="fas fa-magic-wand-sparkles text-white text-sm"></i>
                    </div>
                    <div>
                        <h3 className="font-semibold text-gray-900">AI Assistant</h3>
                        <p className="text-xs text-gray-500">
                            {activeEmail ? `Context: ${activeEmail.subject}` : 'Always ready to help'}
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-1">
                    <button
                        onClick={onMaximize}
                        className="p-1 text-gray-400 hover:text-gray-600 rounded"
                        title={isMaximized ? 'Minimize' : 'Maximize'}
                    >
                        <i className={`fas ${isMaximized ? 'fa-compress' : 'fa-expand'} text-sm`}></i>
                    </button>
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
                    <button
                        onClick={() => handleQuickAction('draft-reply')}
                        className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg flex items-center gap-2"
                    >
                        <i className="fas fa-reply text-indigo-500"></i>
                        Draft Reply
                    </button>
                    <button
                        onClick={() => handleQuickAction('summarize')}
                        className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg flex items-center gap-2"
                    >
                        <i className="fas fa-list text-green-500"></i>
                        Summarize Thread
                    </button>
                    <button
                        onClick={() => handleQuickAction('schedule')}
                        className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg flex items-center gap-2"
                    >
                        <i className="fas fa-calendar text-blue-500"></i>
                        Schedule Meeting
                    </button>
                    <button
                        onClick={() => handleQuickAction('translate')}
                        className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg flex items-center gap-2"
                    >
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
                <div ref={messagesEndRef} />
            </div>

            {/* Chat Input */}
            <div className="p-4 border-t border-gray-200">
                <div className="flex gap-2">
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Ask AI anything..."
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm"
                    />
                    <button
                        onClick={handleSendMessage}
                        disabled={!inputValue.trim() || isTyping}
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