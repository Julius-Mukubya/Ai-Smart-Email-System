import React, { useRef } from 'react';
import Button from '../UI/Button';

function ContactAutocomplete({ value, onChange, placeholder }) {
    const [suggestions, setSuggestions] = React.useState([]);
    const [loading, setLoading] = React.useState(false);
    const [open, setOpen] = React.useState(false);
    const debounceRef = useRef(null);
    const wrapperRef = useRef(null);

    const handleChange = (e) => {
        const val = e.target.value;
        onChange(val);

        clearTimeout(debounceRef.current);
        if (val.length < 2) { setSuggestions([]); setOpen(false); return; }

        debounceRef.current = setTimeout(async () => {
            setLoading(true);
            try {
                const res = await axios.get('/gmail/contacts', { params: { q: val } });
                setSuggestions(res.data.contacts || []);
                setOpen(true);
            } catch {
                setSuggestions([]);
            } finally {
                setLoading(false);
            }
        }, 300);
    };

    const pick = (contact) => {
        onChange(contact.email);
        setSuggestions([]);
        setOpen(false);
    };

    // Close on outside click
    React.useEffect(() => {
        const handler = (e) => { if (wrapperRef.current && !wrapperRef.current.contains(e.target)) setOpen(false); };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    return (
        <div className="relative flex-1" ref={wrapperRef}>
            <input
                type="text"
                value={value}
                onChange={handleChange}
                onFocus={() => suggestions.length > 0 && setOpen(true)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                placeholder={placeholder}
                autoComplete="off"
            />
            {loading && (
                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                    <i className="fas fa-spinner fa-spin text-gray-400 text-xs"></i>
                </div>
            )}
            {open && suggestions.length > 0 && (
                <div className="absolute z-50 top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-48 overflow-y-auto">
                    {suggestions.map((c, i) => (
                        <button
                            key={i}
                            type="button"
                            onMouseDown={() => pick(c)}
                            className="w-full px-4 py-2.5 text-left hover:bg-indigo-50 flex items-center gap-3 border-b border-gray-100 last:border-0"
                        >
                            <div className="w-7 h-7 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 text-xs font-medium flex-shrink-0">
                                {c.name ? c.name[0].toUpperCase() : c.email[0].toUpperCase()}
                            </div>
                            <div className="min-w-0">
                                {c.name && <p className="text-sm font-medium text-gray-900 truncate">{c.name}</p>}
                                <p className="text-xs text-gray-500 truncate">{c.email}</p>
                            </div>
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

export default function NewEmailModal({ isOpen, onClose, onSend, onSaveDraft }) {
    const [formData, setFormData] = React.useState({ to: '', cc: '', bcc: '', subject: '', body: '' });
    const [showCc, setShowCc] = React.useState(false);
    const [showBcc, setShowBcc] = React.useState(false);
    const [sending, setSending] = React.useState(false);

    React.useEffect(() => {
        if (isOpen) {
            setFormData({ to: '', cc: '', bcc: '', subject: '', body: '' });
            setShowCc(false);
            setShowBcc(false);
        }
    }, [isOpen]);

    const handleInputChange = (field, value) => setFormData(prev => ({ ...prev, [field]: value }));

    const handleSend = async () => {
        setSending(true);
        try {
            await axios.post('/gmail/send', {
                to: formData.to,
                subject: formData.subject,
                body: formData.body,
            });
            onSend?.(formData);
            onClose();
        } catch {
            alert('Failed to send email. Please try again.');
        } finally {
            setSending(false);
        }
    };

    const handleSaveDraft = () => { onSaveDraft?.(formData); onClose(); };

    const handleKeyDown = (e) => {
        if (e.key === 'Escape') onClose();
        if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) handleSend();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none" onKeyDown={handleKeyDown}>
            <div className="w-full max-w-3xl pointer-events-auto">
                <div className="relative bg-white rounded-lg shadow-2xl border border-gray-200 max-h-[85vh] flex flex-col">
                    {/* Header */}
                    <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gray-50 rounded-t-lg">
                        <h2 className="text-lg font-semibold text-gray-900">New Message</h2>
                        <button onClick={onClose} className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-200 rounded transition-colors">
                            <i className="fas fa-times text-sm"></i>
                        </button>
                    </div>

                    <div className="flex-1 flex flex-col overflow-hidden">
                        {/* Recipients */}
                        <div className="p-4 border-b border-gray-200 space-y-3">
                            {/* To */}
                            <div className="flex items-center gap-3">
                                <label className="text-sm font-medium text-gray-700 w-12">To:</label>
                                <ContactAutocomplete
                                    value={formData.to}
                                    onChange={(v) => handleInputChange('to', v)}
                                    placeholder="Enter recipient email..."
                                />
                                <div className="flex gap-2">
                                    {!showCc && <button onClick={() => setShowCc(true)} className="text-sm text-indigo-600 hover:text-indigo-800">Cc</button>}
                                    {!showBcc && <button onClick={() => setShowBcc(true)} className="text-sm text-indigo-600 hover:text-indigo-800">Bcc</button>}
                                </div>
                            </div>

                            {/* Cc */}
                            {showCc && (
                                <div className="flex items-center gap-3">
                                    <label className="text-sm font-medium text-gray-700 w-12">Cc:</label>
                                    <ContactAutocomplete value={formData.cc} onChange={(v) => handleInputChange('cc', v)} placeholder="Enter CC recipients..." />
                                    <button onClick={() => setShowCc(false)} className="text-gray-400 hover:text-gray-600"><i className="fas fa-times text-sm"></i></button>
                                </div>
                            )}

                            {/* Bcc */}
                            {showBcc && (
                                <div className="flex items-center gap-3">
                                    <label className="text-sm font-medium text-gray-700 w-12">Bcc:</label>
                                    <ContactAutocomplete value={formData.bcc} onChange={(v) => handleInputChange('bcc', v)} placeholder="Enter BCC recipients..." />
                                    <button onClick={() => setShowBcc(false)} className="text-gray-400 hover:text-gray-600"><i className="fas fa-times text-sm"></i></button>
                                </div>
                            )}

                            {/* Subject */}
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

                        {/* Body */}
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
                            <button className="p-1.5 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded text-sm" title="Bold"><i className="fas fa-bold"></i></button>
                            <button className="p-1.5 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded text-sm" title="Italic"><i className="fas fa-italic"></i></button>
                            <button className="p-1.5 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded text-sm" title="Underline"><i className="fas fa-underline"></i></button>
                            <div className="w-px h-4 bg-gray-300 mx-1"></div>
                            <button className="p-1.5 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded text-sm" title="Attach File"><i className="fas fa-paperclip"></i></button>
                            <button className="p-1.5 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded text-sm" title="Insert Link"><i className="fas fa-link"></i></button>
                        </div>
                        <div className="flex items-center gap-2">
                            <Button
                                icon={sending ? 'fas fa-spinner fa-spin' : 'fas fa-paper-plane'}
                                text={sending ? 'Sending...' : 'Send'}
                                variant="primary"
                                size="sm"
                                onClick={handleSend}
                                disabled={!formData.to.trim() || !formData.subject.trim() || sending}
                            />
                            <button onClick={handleSaveDraft} className="p-1.5 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded text-sm" title="Save Draft">
                                <i className="fas fa-save"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
