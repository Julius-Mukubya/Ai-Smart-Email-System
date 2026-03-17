import React from 'react';

const EmailViewer = ({ 
    email = null,
    className = ""
}) => {
    if (!email) {
        return (
            <div className={`flex-1 flex items-center justify-center text-gray-500 ${className}`}>
                <div className="text-center">
                    <i className="fas fa-envelope-open text-4xl mb-4"></i>
                    <p className="text-lg font-medium">Select an email to view</p>
                    <p className="text-sm">Choose an email from the list to read its content</p>
                </div>
            </div>
        );
    }

    const getInitials = (name) => {
        return name
            .split(' ')
            .map(word => word.charAt(0))
            .join('')
            .toUpperCase()
            .slice(0, 2);
    };

    return (
        <div className={`h-full flex flex-col ${className}`}>
            {/* Email Header - Fixed height */}
            <div className="h-32 p-6 border-b border-gray-200 flex-shrink-0">
                <div className="flex items-start gap-4 mb-4">
                    {/* Sender Avatar */}
                    <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center text-white font-medium flex-shrink-0">
                        {email.sender.avatar ? (
                            <img 
                                src={email.sender.avatar} 
                                alt={email.sender.name}
                                className="w-12 h-12 rounded-full object-cover"
                            />
                        ) : (
                            getInitials(email.sender.name)
                        )}
                    </div>
                    
                    <div className="flex-1">
                        <h1 className="text-xl font-semibold text-gray-900 mb-2">
                            {email.subject}
                        </h1>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                            <span className="font-medium">{email.sender.name}</span>
                            <span>&lt;{email.sender.email}&gt;</span>
                            <span>{email.time}</span>
                        </div>
                    </div>
                </div>
                
                {/* Attachment indicator */}
                {email.hasAttachment && (
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                        <i className="fas fa-paperclip"></i>
                        <span>This email has attachments</span>
                    </div>
                )}
            </div>
            
            {/* Scrollable Email Content - Takes remaining space minus button area */}
            <div className="flex-1 overflow-y-auto">
                <div className="p-6">
                    <div className="prose max-w-none">
                        <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                            {email.preview}
                            
                            {/* Extended content for demo */}
                            {email.id === 1 && (
                                <>
                                    {"\n\n"}
                                    {"Thank you for your time and I look forward to hearing from everyone soon."}
                                    {"\n\n"}
                                    {"Please find the agenda attached for your review."}
                                    {"\n\n"}
                                    {"Best regards,"}
                                    {"\n"}
                                    {email.sender.name}
                                </>
                            )}
                            
                            {email.id === 2 && (
                                <>
                                    {"\n\n"}
                                    {"Key metrics from this campaign:"}
                                    {"\n"}
                                    {"• Open Rate: 25.3%"}
                                    {"\n"}
                                    {"• Click-through Rate: 8.1%"}
                                    {"\n"}
                                    {"• Conversion Rate: 2.4%"}
                                    {"\n\n"}
                                    {"This represents a 15% improvement over our previous campaign."}
                                </>
                            )}
                        </p>
                    </div>

                    {/* AI Summary at bottom of email content */}
                    {email.aiSummary && (
                        <div className="mt-8 p-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border border-purple-200">
                            <div className="flex items-center gap-2 mb-3">
                                <i className="fas fa-magic-wand-sparkles text-purple-600"></i>
                                <span className="text-sm font-medium text-purple-700">AI Summary</span>
                            </div>
                            <div className="text-sm text-purple-800 bg-white p-3 rounded-md border border-purple-200">
                                {email.aiSummary}
                            </div>
                        </div>
                    )}
                </div>
            </div>
            
            {/* Fixed Bottom Action Buttons - Increased height */}
            <div className="h-24 p-6 border-t border-gray-200 bg-gray-50 flex-shrink-0">
                <div className="flex justify-between items-center h-full">
                    <div className="flex gap-3">
                        <button
                            onClick={() => console.log('Reply to:', email.subject)}
                            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors duration-200 flex items-center gap-2"
                        >
                            <i className="fas fa-reply text-sm"></i>
                            Reply
                        </button>
                        <button
                            onClick={() => console.log('Forward:', email.subject)}
                            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200 flex items-center gap-2"
                        >
                            <i className="fas fa-share text-sm"></i>
                            Forward
                        </button>
                    </div>
                    
                    <button
                        onClick={() => console.log('AI Reply to:', email.subject)}
                        className="px-4 py-2 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-lg hover:from-purple-600 hover:to-indigo-700 transition-all duration-200 flex items-center gap-2"
                    >
                        <i className="fas fa-magic-wand-sparkles text-sm"></i>
                        AI Reply
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EmailViewer;