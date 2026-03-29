import React, { useState } from 'react';

const EmailViewer = ({
    email = null,
    onEmailUpdate = null, // callback to update email state in parent
    onEmailRemove = null, // callback to remove email from list
    className = ""
}) => {
    const [localEmail, setLocalEmail] = useState(null);
    const [actionLoading, setActionLoading] = useState(null);
    const [toast, setToast] = useState(null);

    // Use localEmail for optimistic updates, fall back to prop
    const current = localEmail || email;

    React.useEffect(() => {
        setLocalEmail(null); // reset local state when email changes
    }, [email?.id]);

    const showToast = (msg, type = 'success') => {
        setToast({ msg, type });
        setTimeout(() => setToast(null), 3000);
    };

    const doAction = async (action, optimisticUpdate = null) => {
        if (!current?.id) return;
        setActionLoading(action);

        // Optimistic update
        if (optimisticUpdate) {
            const updated = { ...current, ...optimisticUpdate };
            setLocalEmail(updated);
            onEmailUpdate?.(updated);
        }

        try {
            await axios.post(`/gmail/emails/${current.id}/action`, { action });

            // Actions that remove email from current view
            if (['archive', 'trash', 'spam'].includes(action)) {
                showToast(
                    action === 'archive' ? 'Archived' :
                    action === 'trash'   ? 'Moved to trash' : 'Marked as spam'
                );
                setTimeout(() => onEmailRemove?.(current.id), 800);
            } else {
                showToast(
                    action === 'star'   ? 'Starred' :
                    action === 'unstar' ? 'Unstarred' :
                    action === 'read'   ? 'Marked as read' : 'Marked as unread'
                );
            }
        } catch {
            // Revert optimistic update on failure
            setLocalEmail(null);
            onEmailUpdate?.(email);
            showToast('Action failed. Please try again.', 'error');
        } finally {
            setActionLoading(null);
        }
    };

    if (!current) {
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

    const getInitials = (name) => name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);

    return (
        <div className={`h-full flex flex-col relative ${className}`}>
            {/* Toast */}
            {toast && (
                <div className={`absolute top-4 right-4 z-50 px-4 py-2 rounded-lg text-sm font-medium shadow-lg transition-all ${
                    toast.type === 'error' ? 'bg-red-100 text-red-700 border border-red-200' : 'bg-green-100 text-green-700 border border-green-200'
                }`}>
                    {toast.msg}
                </div>
            )}

            {/* Email Header */}
            <div className="min-h-32 p-4 md:p-6 border-b border-gray-200 flex-shrink-0">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                    <div className="flex items-start gap-3 md:gap-4 flex-1 min-w-0">
                        <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-medium flex-shrink-0">
                            {current.sender?.avatar ? (
                                <img src={current.sender.avatar} alt={current.sender.name} className="w-full h-full rounded-full object-cover" />
                            ) : (
                                <span className="text-sm md:text-base">{getInitials(current.sender?.name || '?')}</span>
                            )}
                        </div>
                        <div className="flex-1 min-w-0">
                            <h1 className="text-lg md:text-xl font-semibold text-gray-900 mb-2 break-words">{current.subject}</h1>
                            <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-sm text-gray-600">
                                <span className="font-medium truncate">{current.sender?.name}</span>
                                <span className="text-xs truncate">&lt;{current.sender?.email}&gt;</span>
                                <span className="text-xs flex-shrink-0">{current.time}</span>
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center justify-end gap-1 flex-shrink-0">
                        {/* Star / Unstar */}
                        <button
                            onClick={() => doAction(current.isStarred ? 'unstar' : 'star', { isStarred: !current.isStarred })}
                            disabled={actionLoading === 'star' || actionLoading === 'unstar'}
                            className={`p-1.5 md:p-2 rounded transition-colors ${current.isStarred ? 'text-yellow-500 hover:text-yellow-600' : 'text-gray-400 hover:text-yellow-500'} hover:bg-gray-100`}
                            title={current.isStarred ? 'Unstar' : 'Star'}
                        >
                            <i className={`fas fa-star text-sm`}></i>
                        </button>

                        {/* Archive */}
                        <button
                            onClick={() => doAction('archive')}
                            disabled={!!actionLoading}
                            className="p-1.5 md:p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded transition-colors"
                            title="Archive"
                        >
                            {actionLoading === 'archive'
                                ? <i className="fas fa-spinner fa-spin text-sm"></i>
                                : <i className="fas fa-archive text-sm"></i>}
                        </button>

                        {/* Report Spam */}
                        <button
                            onClick={() => doAction('spam')}
                            disabled={!!actionLoading}
                            className="p-1.5 md:p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                            title="Report Spam"
                        >
                            {actionLoading === 'spam'
                                ? <i className="fas fa-spinner fa-spin text-sm"></i>
                                : <i className="fas fa-exclamation-triangle text-sm"></i>}
                        </button>

                        {/* Delete / Trash */}
                        <button
                            onClick={() => doAction('trash')}
                            disabled={!!actionLoading}
                            className="p-1.5 md:p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                            title="Move to Trash"
                        >
                            {actionLoading === 'trash'
                                ? <i className="fas fa-spinner fa-spin text-sm"></i>
                                : <i className="fas fa-trash text-sm"></i>}
                        </button>

                        {/* Mark read/unread */}
                        <button
                            onClick={() => doAction(current.isRead ? 'unread' : 'read', { isRead: !current.isRead })}
                            disabled={!!actionLoading}
                            className="p-1.5 md:p-2 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded transition-colors"
                            title={current.isRead ? 'Mark as Unread' : 'Mark as Read'}
                        >
                            <i className={`fas ${current.isRead ? 'fa-envelope' : 'fa-envelope-open'} text-sm`}></i>
                        </button>
                    </div>
                </div>

                {current.hasAttachment && (
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                        <i className="fas fa-paperclip"></i>
                        <span>This email has attachments</span>
                    </div>
                )}
            </div>

            {/* Email Body */}
            <div className="flex-1 overflow-y-auto">
                <div className="p-6">
                    {current.bodyHtml ? (
                        <iframe
                            srcDoc={current.bodyHtml}
                            sandbox="allow-scripts allow-popups"
                            className="w-full border-0"
                            style={{ minHeight: '400px' }}
                            onLoad={(e) => {
                                try {
                                    const doc = e.target.contentDocument;
                                    if (doc) e.target.style.height = doc.documentElement.scrollHeight + 32 + 'px';
                                } catch {}
                            }}
                            title="Email content"
                        />
                    ) : (
                        <p className="text-gray-700 leading-relaxed whitespace-pre-wrap text-sm">
                            {current.body || current.preview}
                        </p>
                    )}

                    {current.aiSummary && (
                        <div className="mt-8 p-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border border-purple-200">
                            <div className="flex items-center gap-2 mb-3">
                                <i className="fas fa-magic-wand-sparkles text-purple-600"></i>
                                <span className="text-sm font-medium text-purple-700">AI Summary</span>
                            </div>
                            <div className="text-sm text-purple-800 bg-white p-3 rounded-md border border-purple-200">
                                {current.aiSummary}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Bottom Actions */}
            <div className="h-24 p-6 border-t border-gray-200 bg-gray-50 flex-shrink-0">
                <div className="flex justify-between items-center h-full">
                    <div className="flex gap-3">
                        <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors flex items-center gap-2">
                            <i className="fas fa-reply text-sm"></i>Reply
                        </button>
                        <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2">
                            <i className="fas fa-share text-sm"></i>Forward
                        </button>
                    </div>
                    <button className="px-4 py-2 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-lg hover:from-purple-600 hover:to-indigo-700 transition-all flex items-center gap-2">
                        <i className="fas fa-magic-wand-sparkles text-sm"></i>AI Reply
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EmailViewer;
