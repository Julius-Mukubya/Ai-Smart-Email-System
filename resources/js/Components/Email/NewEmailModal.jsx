import React from 'react';
import Button from '../UI/Button';

export default function NewEmailModal({ isOpen, onClose, onSend, onSaveDraft }) {
    const [formData, setFormData] = React.useState({
        to: '',
        cc: '',
        bcc: '',
        subject: '',
        body: ''
    });
    const [showCc, setShowCc] = React.useState(false);
    const [showBcc, setShowBcc] = React.useState(false);

    // Reset form when modal opens
    React.useEffect(() => {
        if (isOpen) {
            setFormData({
                to: '',
                cc: '',
                bcc: '',
                subject: '',
                body: ''
            });
            setShowCc(false);
            setShowBcc(false);
        }
    }, [isOpen]);

    const handleInputChange = (field, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleSend = () => {
        if (onSend) {
            onSend(formData);
        }
        onClose();
    };

    const handleSaveDraft = () => {
        if (onSaveDraft) {
            onSaveDraft(formData);
        }
        onClose();
    };

    const handleKeyDown = (e) => {
        // Close modal on Escape key
        if (e.key === 'Escape') {
            onClose();
        }
        // Send email on Ctrl+Enter
        if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
            handleSend();
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none" onKeyDown={handleKeyDown}>
            {/* Modal centered on screen */}
            <div className="w-full max-w-3xl pointer-events-auto">
                <div className="relative bg-white rounded-lg shadow-2xl border border-gray-200 max-h-[85vh] flex flex-col">
                    {/* Header */}
                    <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gray-50 rounded-t-lg">
                        <h2 className="text-lg font-semibold text-gray-900">New Message</h2>
                        <div className="flex items-center gap-2">
                            {/* Close Button */}
                            <button
                                onClick={onClose}
                                className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-200 rounded transition-colors"
                                title="Close"
                            >
                                <i className="fas fa-times text-sm"></i>
                            </button>
                        </div>
                    </div>
                    
                    {/* Form */}
                    <div className="flex-1 flex flex-col overflow-hidden">
                        {/* Recipients Section */}
                        <div className="p-4 border-b border-gray-200 space-y-3">
                            {/* To Field */}
                            <div className="flex items-center gap-3">
                                <label className="text-sm font-medium text-gray-700 w-12">To:</label>
                                <input
                                    type="email"
                                    value={formData.to}
                                    onChange={(e) => handleInputChange('to', e.target.value)}
                                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                    placeholder="Enter recipient email addresses..."
                                    multiple
                                />
                                <div className="flex gap-2">
                                    {!showCc && (
                                        <button
                                            onClick={() => setShowCc(true)}
                                            className="text-sm text-indigo-600 hover:text-indigo-800"
                                        >
                                            Cc
                                        </button>
                                    )}
                                    {!showBcc && (
                                        <button
                                            onClick={() => setShowBcc(true)}
                                            className="text-sm text-indigo-600 hover:text-indigo-800"
                                        >
                                            Bcc
                                        </button>
                                    )}
                                </div>
                            </div>
                            
                            {/* CC Field */}
                            {showCc && (
                                <div className="flex items-center gap-3">
                                    <label className="text-sm font-medium text-gray-700 w-12">Cc:</label>
                                    <input
                                        type="email"
                                        value={formData.cc}
                                        onChange={(e) => handleInputChange('cc', e.target.value)}
                                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                        placeholder="Enter CC recipients..."
                                        multiple
                                    />
                                    <button
                                        onClick={() => setShowCc(false)}
                                        className="text-sm text-gray-400 hover:text-gray-600"
                                    >
                                        <i className="fas fa-times"></i>
                                    </button>
                                </div>
                            )}
                            
                            {/* BCC Field */}
                            {showBcc && (
                                <div className="flex items-center gap-3">
                                    <label className="text-sm font-medium text-gray-700 w-12">Bcc:</label>
                                    <input
                                        type="email"
                                        value={formData.bcc}
                                        onChange={(e) => handleInputChange('bcc', e.target.value)}
                                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                        placeholder="Enter BCC recipients..."
                                        multiple
                                    />
                                    <button
                                        onClick={() => setShowBcc(false)}
                                        className="text-sm text-gray-400 hover:text-gray-600"
                                    >
                                        <i className="fas fa-times"></i>
                                    </button>
                                </div>
                            )}
                            
                            {/* Subject Field */}
                            <div className="flex items-center gap-3">
                                <label className="text-sm font-medium text-gray-700 w-12">Subject:</label>
                                <input
                                    type="text"
                                    value={formData.subject}
                                    onChange={(e) => handleInputChange('subject', e.target.value)}
                                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                    placeholder="Enter email subject..."
                                />
                            </div>
                        </div>
                        
                        {/* Message Body */}
                        <div className="flex-1 p-4">
                            <textarea
                                value={formData.body}
                                onChange={(e) => handleInputChange('body', e.target.value)}
                                className="w-full h-full min-h-[250px] px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none"
                                placeholder="Compose your message..."
                            />
                        </div>
                    </div>
                    
                    {/* Footer */}
                    <div className="flex items-center justify-between p-4 border-t border-gray-200 bg-white">
                        <div className="flex items-center gap-2">
                            {/* Formatting Tools */}
                            <button className="p-1.5 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded text-sm" title="Bold">
                                <i className="fas fa-bold"></i>
                            </button>
                            <button className="p-1.5 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded text-sm" title="Italic">
                                <i className="fas fa-italic"></i>
                            </button>
                            <button className="p-1.5 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded text-sm" title="Underline">
                                <i className="fas fa-underline"></i>
                            </button>
                            <div className="w-px h-4 bg-gray-300 mx-1"></div>
                            <button className="p-1.5 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded text-sm" title="Attach File">
                                <i className="fas fa-paperclip"></i>
                            </button>
                            <button className="p-1.5 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded text-sm" title="Insert Link">
                                <i className="fas fa-link"></i>
                            </button>
                            <button className="p-1.5 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded text-sm" title="Insert Emoji">
                                <i className="fas fa-smile"></i>
                            </button>
                            <button className="p-1.5 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded text-sm" title="Delete Draft">
                                <i className="fas fa-trash"></i>
                            </button>
                        </div>
                        
                        <div className="flex items-center gap-2">
                            <Button
                                icon="fas fa-paper-plane"
                                text="Send"
                                variant="primary"
                                size="sm"
                                onClick={handleSend}
                                disabled={!formData.to.trim() || !formData.subject.trim()}
                            />
                            <button
                                onClick={handleSaveDraft}
                                className="p-1.5 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded text-sm"
                                title="Save Draft"
                            >
                                <i className="fas fa-save"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}