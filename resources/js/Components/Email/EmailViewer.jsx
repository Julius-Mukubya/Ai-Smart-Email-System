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
        <div className={`flex-1 flex flex-col ${className}`}>
            {/* Email Header */}
            <div className="p-6 border-b border-gray-200">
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
            
            {/* Email Content */}
            <div className="flex-1 p-6 overflow-y-auto">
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
            </div>
        </div>
    );
};

export default EmailViewer;