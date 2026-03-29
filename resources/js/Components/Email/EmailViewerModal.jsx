import React, { useState } from 'react';

export default function EmailViewerModal({ email, onClose, onEmailUpdate, onEmailRemove }) {
    const [actionLoading, setActionLoading] = useState(null);
    const [localEmail, setLocalEmail] = useState(null);
    const [toast, setToast] = useState(null);
    const [showReply, setShowReply] = useState(false);
    const [replyBody, setReplyBody] = useState('');
    const [sending, setSending] = useState(false);

    const current = localEmail || email;

    const showToast = (msg, type = 'success') => {
        setToast({ msg, type });
        setTimeout(() => setToast(null), 3000);
    };

    const doAction = async (action, optimistic = null) => {
        setActionLoading(action);
        if (optimistic) {
            const updated = { ...current, ...optimistic };
            setLocalEmail(updated);
            onEmailUpdate?.(updated);
        }
        try {
            await axios.post(`/gmail/emails/${current.id}/action`, { action });
            if (['archive', 'trash', 'spam'].includes(action)) {
                showToast(action === 'archive' ? 'Archived' : action === 'trash' ? 'Moved to trash' : 'Marked as spam');
                setTimeout(() => { onEmailRemove?.(current.id); onClose(); }, 800);
            } else {
                showToast(action === 'star' ? 'Starred' : action === 'unstar' ? 'Unstarred' : action === 'read' ? 'Marked as read' : 'Marked as unread');
            }
        } catch {
            setLocalEmail(null);
            showToast('Action failed.', 'error');
        } finally {
            setActionLoading(null);
        }
    };

    const handleReply = async () => {
        if (!replyBody.trim()) return;
        setSending(true);
        try {
            await axios.post('/gmail/send', {
                to: current.sender?.email,
                subject: `Re: ${current.subject}`,
                body: replyBody,
            });
            showToast('Reply sent!');
            setShowReply(false);
            setReplyBody('');
        } catch {
            showToast('Failed to send reply.', 'error');
        } finally {
            setSending(false);
        }
    };

    const getInitials = (name) => (name || '?').split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);

    if (!current) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/40" onClick={onClose} />

            {/* Modal */}
            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col z-10">
                {/* Toast */}
                {toast && (
                    <div className={`absolute top-4 right-4 z-50 px-4 py-2 rounded-lg text-sm font-medium shadow ${
                        toast.type === 'error' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
                    }`}>{toast.msg}</div>
                )}

                {/* Header */}
                <div className="flex items-start justify-between p-5 border-b border-gray-200 flex-shrink-0">
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                        <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-medium flex-shrink-0">
                            {getInitials(current.sender?.name)}
                        </div>
                        <div className="min-w-0">
                            <h2 className="text-base font-semibold text-gray-900 truncate">{current.subject}</h2>
                            <p className="text-sm text-gray-500">
                                <span className="font-medium text-gray-700">{current.sender?.name}</span>
                                {' '}&lt;{current.sender?.email}&gt;
                                <span className="ml-3 text-xs">{current.time}</span>
                            </p>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-1 ml-4 flex-shrink-0">
                        <button onClick={() => doAction(current.isStarred ? 'unstar' : 'star', { isStarred: !current.isStarred })}
                            className={`p-1.5 rounded hover:bg-gray-100 transition-colors ${current.isStarred ? 'text-yellow-500' : 'text-gray-400 hover:text-yellow-500'}`}
                            title={current.isStarred ? 'Unstar' : 'Star'}>
                            <i className="fas fa-star text-sm"></i>
                        </button>
                        <button onClick={() => doAction('archive')} disabled={!!actionLoading}
                            className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded transition-colors" title="Archive">
                            {actionLoading === 'archive' ? <i className="fas fa-spinner fa-spin text-sm"></i> : <i className="fas fa-archive text-sm"></i>}
                        </button>
                        <button onClick={() => doAction('spam')} disabled={!!actionLoading}
                            className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors" title="Spam">
                            {actionLoading === 'spam' ? <i className="fas fa-spinner fa-spin text-sm"></i> : <i className="fas fa-exclamation-triangle text-sm"></i>}
                        </button>
                        <button onClick={() => doAction('trash')} disabled={!!actionLoading}
                            className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors" title="Delete">
                            {actionLoading === 'trash' ? <i className="fas fa-spinner fa-spin text-sm"></i> : <i className="fas fa-trash text-sm"></i>}
                        </button>
                        <button onClick={() => doAction(current.isRead ? 'unread' : 'read', { isRead: !current.isRead })}
                            className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded transition-colors"
                            title={current.isRead ? 'Mark unread' : 'Mark read'}>
                            <i className={`fas ${current.isRead ? 'fa-envelope' : 'fa-envelope-open'} text-sm`}></i>
                        </button>
                        <div className="w-px h-4 bg-gray-200 mx-1"></div>
                        <button onClick={onClose} className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded transition-colors" title="Close">
                            <i className="fas fa-times text-sm"></i>
                        </button>
                    </div>
                </div>

                {/* Body */}
                <div className="flex-1 overflow-y-auto">
                    {current.bodyHtml ? (
                        <iframe
                            srcDoc={current.bodyHtml}
                            sandbox="allow-same-origin allow-popups"
                            className="w-full border-0"
                            style={{ minHeight: '300px' }}
                            onLoad={(e) => {
                                try {
                                    const doc = e.target.contentDocument;
                                    if (doc) e.target.style.height = doc.documentElement.scrollHeight + 32 + 'px';
                                } catch {}
                            }}
                            title="Email content"
                        />
                    ) : (
                        <div className="p-6">
                            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap text-sm">
                                {current.body || current.preview}
                            </p>
                        </div>
                    )}
                </div>

                {/* Reply area */}
                {showReply && (
                    <div className="border-t border-gray-200 p-4 flex-shrink-0">
                        <textarea
                            value={replyBody}
                            onChange={e => setReplyBody(e.target.value)}
                            rows={4}
                            placeholder={`Reply to ${current.sender?.name}...`}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none outline-none"
                        />
                        <div className="flex justify-end gap-2 mt-2">
                            <button onClick={() => setShowReply(false)} className="px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">Cancel</button>
                            <button onClick={handleReply} disabled={!replyBody.trim() || sending}
                                className="px-4 py-1.5 text-sm bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 flex items-center gap-2">
                                {sending ? <i className="fas fa-spinner fa-spin"></i> : <i className="fas fa-paper-plane"></i>}
                                {sending ? 'Sending...' : 'Send'}
                            </button>
                        </div>
                    </div>
                )}

                {/* Footer */}
                {!showReply && (
                    <div className="border-t border-gray-200 p-4 flex items-center justify-between flex-shrink-0 bg-gray-50 rounded-b-2xl">
                        <div className="flex gap-2">
                            <button onClick={() => setShowReply(true)}
                                className="px-4 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 flex items-center gap-2">
                                <i className="fas fa-reply text-xs"></i>Reply
                            </button>
                            <button className="px-4 py-2 border border-gray-300 text-gray-700 text-sm rounded-lg hover:bg-gray-50 flex items-center gap-2">
                                <i className="fas fa-share text-xs"></i>Forward
                            </button>
                        </div>
                        <button onClick={() => {
                            const msg = `Email from ${current.sender?.name}: Subject: "${current.subject}". ${current.preview}`;
                            window.dispatchEvent(new CustomEvent('ai-context', { detail: msg }));
                            onClose();
                        }} className="px-4 py-2 bg-gradient-to-r from-purple-500 to-indigo-600 text-white text-sm rounded-lg hover:from-purple-600 hover:to-indigo-700 flex items-center gap-2">
                            <i className="fas fa-magic-wand-sparkles text-xs"></i>AI Reply
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
