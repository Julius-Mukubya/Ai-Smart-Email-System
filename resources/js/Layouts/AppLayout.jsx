import { Head } from '@inertiajs/react';
import React from 'react';
import Button from '../Components/UI/Button';
import SidebarItem from '../Components/UI/SidebarItem';
import SearchBar from '../Components/UI/SearchBar';
import NotificationBell from '../Components/UI/NotificationBell';
import UserProfile from '../Components/UI/UserProfile';
import Category from '../Components/UI/Category';
import EmailList from '../Components/Email/EmailList';
import EmailTabs from '../Components/Email/EmailTabs';
import EmailViewer from '../Components/Email/EmailViewer';
import AIPanel from '../Components/AI/AIPanel';
import NewEmailModal from '../Components/Email/NewEmailModal';

export default function AppLayout({ children, title }) {
    const [selectedEmails, setSelectedEmails] = React.useState([]);
    const [selectAll, setSelectAll] = React.useState(false);
    const [openEmails, setOpenEmails] = React.useState([]);
    const [activeEmailId, setActiveEmailId] = React.useState(null);
    const [activeCategory, setActiveCategory] = React.useState('all');
    const [activeFolder, setActiveFolder] = React.useState('inbox');
    const [activeSection, setActiveSection] = React.useState(null); // For AI & Tools sections
    const [isAIPanelVisible, setIsAIPanelVisible] = React.useState(true); // For AI panel visibility
    const [isAIPanelMaximized, setIsAIPanelMaximized] = React.useState(false); // For AI panel maximized state
    const [isNewEmailModalOpen, setIsNewEmailModalOpen] = React.useState(false); // For new email modal

    const handleEmailSelect = (email, isSelected) => {
        if (isSelected) {
            // Add to selection
            setSelectedEmails(prev => {
                if (prev.includes(email.id)) return prev; // Already selected
                return [...prev, email.id];
            });
            // Add email to open tabs if not already open
            setOpenEmails(prev => {
                if (prev.find(openEmail => openEmail.id === email.id)) return prev; // Already open
                const newTabs = [...prev, email];
                // Set as active if it's the first tab
                if (prev.length === 0) {
                    setActiveEmailId(email.id);
                }
                return newTabs;
            });
        } else {
            // Remove from selection
            setSelectedEmails(prev => prev.filter(id => id !== email.id));
            // Remove email tab
            setOpenEmails(prev => {
                const filtered = prev.filter(openEmail => openEmail.id !== email.id);
                // If closing the active tab, set active to the first remaining tab or null
                if (activeEmailId === email.id) {
                    setActiveEmailId(filtered.length > 0 ? filtered[0].id : null);
                }
                return filtered;
            });
        }
    };

    const handleSelectAll = (checked) => {
        setSelectAll(checked);
        if (checked) {
            // Select all filtered email IDs
            const filteredEmailIds = filteredEmails.map(email => email.id);
            setSelectedEmails(filteredEmailIds);
            // Add all filtered emails to tabs
            setOpenEmails(filteredEmails);
            setActiveEmailId(filteredEmails.length > 0 ? filteredEmails[0].id : null);
        } else {
            setSelectedEmails([]);
            setOpenEmails([]);
            setActiveEmailId(null);
        }
    };

    const handleEmailClick = (email) => {
        // Add email to selection if not already selected
        setSelectedEmails(prev => {
            if (prev.includes(email.id)) return prev; // Already selected
            return [...prev, email.id];
        });
        
        // Add email to open tabs if not already open
        setOpenEmails(prev => {
            if (prev.find(openEmail => openEmail.id === email.id)) return prev; // Already open
            return [...prev, email];
        });
        
        // Set as active email (always do this when clicking)
        setActiveEmailId(email.id);
    };

    const handleTabClick = (email) => {
        setActiveEmailId(email.id);
    };

    const handleTabClose = (email) => {
        // Remove from open tabs
        setOpenEmails(prev => prev.filter(openEmail => openEmail.id !== email.id));
        // Remove from selection
        setSelectedEmails(prev => prev.filter(id => id !== email.id));
        // If closing the active tab, set active to the first remaining tab or null
        if (activeEmailId === email.id) {
            const remainingEmails = openEmails.filter(openEmail => openEmail.id !== email.id);
            setActiveEmailId(remainingEmails.length > 0 ? remainingEmails[0].id : null);
        }
    };

    // Get the currently active email
    const activeEmail = openEmails.find(email => email.id === activeEmailId) || null;

    // Render content based on active section
    const renderSectionContent = () => {
        switch (activeSection) {
            case 'ai-assistant':
                return (
                    <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-purple-50 to-indigo-50">
                        <div className="text-center max-w-md">
                            <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6">
                                <i className="fas fa-magic-wand-sparkles text-white text-2xl"></i>
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">AI Assistant</h2>
                            <p className="text-gray-600 mb-6">Your intelligent email companion is ready to help with drafting, summarizing, and managing your emails.</p>
                            <div className="space-y-3">
                                <button className="w-full px-4 py-2 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-lg hover:from-purple-600 hover:to-indigo-700 transition-all">
                                    <i className="fas fa-pen mr-2"></i>Draft Email
                                </button>
                                <button className="w-full px-4 py-2 border border-purple-300 text-purple-700 rounded-lg hover:bg-purple-50 transition-colors">
                                    <i className="fas fa-list mr-2"></i>Summarize Inbox
                                </button>
                                <button className="w-full px-4 py-2 border border-purple-300 text-purple-700 rounded-lg hover:bg-purple-50 transition-colors">
                                    <i className="fas fa-language mr-2"></i>Translate Emails
                                </button>
                            </div>
                        </div>
                    </div>
                );
            
            case 'analytics':
                return (
                    <div className="flex-1 p-6 bg-gray-50 overflow-y-auto">
                        <div className="max-w-4xl mx-auto">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Email Analytics</h2>
                            
                            {/* Stats Cards */}
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                                <div className="bg-white p-6 rounded-lg shadow-sm">
                                    <div className="flex items-center">
                                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                            <i className="fas fa-envelope text-blue-600"></i>
                                        </div>
                                        <div className="ml-4">
                                            <p className="text-sm text-gray-600">Total Emails</p>
                                            <p className="text-2xl font-bold text-gray-900">1,247</p>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="bg-white p-6 rounded-lg shadow-sm">
                                    <div className="flex items-center">
                                        <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                                            <i className="fas fa-paper-plane text-green-600"></i>
                                        </div>
                                        <div className="ml-4">
                                            <p className="text-sm text-gray-600">Sent Today</p>
                                            <p className="text-2xl font-bold text-gray-900">23</p>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="bg-white p-6 rounded-lg shadow-sm">
                                    <div className="flex items-center">
                                        <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                                            <i className="fas fa-clock text-yellow-600"></i>
                                        </div>
                                        <div className="ml-4">
                                            <p className="text-sm text-gray-600">Avg Response</p>
                                            <p className="text-2xl font-bold text-gray-900">2.4h</p>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="bg-white p-6 rounded-lg shadow-sm">
                                    <div className="flex items-center">
                                        <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                                            <i className="fas fa-magic-wand-sparkles text-purple-600"></i>
                                        </div>
                                        <div className="ml-4">
                                            <p className="text-sm text-gray-600">AI Assisted</p>
                                            <p className="text-2xl font-bold text-gray-900">156</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Charts Placeholder */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                <div className="bg-white p-6 rounded-lg shadow-sm">
                                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Email Volume</h3>
                                    <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                                        <p className="text-gray-500">Chart visualization would go here</p>
                                    </div>
                                </div>
                                
                                <div className="bg-white p-6 rounded-lg shadow-sm">
                                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Response Times</h3>
                                    <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                                        <p className="text-gray-500">Chart visualization would go here</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            
            case 'bulk-messaging':
                return (
                    <div className="flex-1 p-6 bg-gray-50 overflow-y-auto">
                        <div className="max-w-4xl mx-auto">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Bulk Messaging</h2>
                            
                            <div className="bg-white rounded-lg shadow-sm p-6">
                                <div className="mb-6">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                                    <input 
                                        type="text" 
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                        placeholder="Enter email subject..."
                                    />
                                </div>
                                
                                <div className="mb-6">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Message Template</label>
                                    <textarea 
                                        rows="8"
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                        placeholder="Hi {{name}},&#10;&#10;Your message here...&#10;&#10;Available placeholders: {{name}}, {{company}}, {{email}}"
                                    ></textarea>
                                </div>
                                
                                <div className="mb-6">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Recipients</label>
                                    <div className="border border-gray-300 rounded-lg p-4 bg-gray-50">
                                        <p className="text-sm text-gray-600 mb-2">Upload CSV or select from contacts</p>
                                        <div className="flex gap-3">
                                            <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
                                                <i className="fas fa-upload mr-2"></i>Upload CSV
                                            </button>
                                            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                                                <i className="fas fa-users mr-2"></i>Select Contacts
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="flex justify-end gap-3">
                                    <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                                        Save Draft
                                    </button>
                                    <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
                                        <i className="fas fa-paper-plane mr-2"></i>Send Campaign
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            
            case 'email-categories':
                return (
                    <div className="flex-1 p-6 bg-gray-50 overflow-y-auto">
                        <div className="max-w-4xl mx-auto">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Email Categories</h2>
                            
                            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">Auto-Categorization Rules</h3>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                                        <div>
                                            <h4 className="font-medium text-gray-900">Work Emails</h4>
                                            <p className="text-sm text-gray-600">Emails from company domains and work-related keywords</p>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">Active</span>
                                            <button className="text-gray-400 hover:text-gray-600">
                                                <i className="fas fa-edit"></i>
                                            </button>
                                        </div>
                                    </div>
                                    
                                    <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                                        <div>
                                            <h4 className="font-medium text-gray-900">Personal</h4>
                                            <p className="text-sm text-gray-600">Emails from friends, family, and personal contacts</p>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">Active</span>
                                            <button className="text-gray-400 hover:text-gray-600">
                                                <i className="fas fa-edit"></i>
                                            </button>
                                        </div>
                                    </div>
                                    
                                    <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                                        <div>
                                            <h4 className="font-medium text-gray-900">Newsletters</h4>
                                            <p className="text-sm text-gray-600">Marketing emails and subscriptions</p>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">Active</span>
                                            <button className="text-gray-400 hover:text-gray-600">
                                                <i className="fas fa-edit"></i>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                
                                <button className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
                                    <i className="fas fa-plus mr-2"></i>Add New Rule
                                </button>
                            </div>
                        </div>
                    </div>
                );
            
            case 'settings':
                return (
                    <div className="flex-1 p-6 bg-gray-50 overflow-y-auto">
                        <div className="max-w-4xl mx-auto">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Settings</h2>
                            
                            <div className="space-y-6">
                                {/* Account Settings */}
                                <div className="bg-white rounded-lg shadow-sm p-6">
                                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Settings</h3>
                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Display Name</label>
                                            <input 
                                                type="text" 
                                                defaultValue="John Doe"
                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                                            <input 
                                                type="email" 
                                                defaultValue="john.doe@aomail.com"
                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                            />
                                        </div>
                                    </div>
                                </div>
                                
                                {/* AI Settings */}
                                <div className="bg-white rounded-lg shadow-sm p-6">
                                    <h3 className="text-lg font-semibold text-gray-900 mb-4">AI Assistant Settings</h3>
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <h4 className="font-medium text-gray-900">Auto-generate summaries</h4>
                                                <p className="text-sm text-gray-600">Automatically create AI summaries for incoming emails</p>
                                            </div>
                                            <label className="relative inline-flex items-center cursor-pointer">
                                                <input type="checkbox" defaultChecked className="sr-only peer" />
                                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                                            </label>
                                        </div>
                                        
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <h4 className="font-medium text-gray-900">Smart reply suggestions</h4>
                                                <p className="text-sm text-gray-600">Show AI-powered reply suggestions</p>
                                            </div>
                                            <label className="relative inline-flex items-center cursor-pointer">
                                                <input type="checkbox" defaultChecked className="sr-only peer" />
                                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                                            </label>
                                        </div>
                                    </div>
                                </div>
                                
                                {/* Notification Settings */}
                                <div className="bg-white rounded-lg shadow-sm p-6">
                                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Notifications</h3>
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <h4 className="font-medium text-gray-900">Email notifications</h4>
                                                <p className="text-sm text-gray-600">Receive notifications for new emails</p>
                                            </div>
                                            <label className="relative inline-flex items-center cursor-pointer">
                                                <input type="checkbox" defaultChecked className="sr-only peer" />
                                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                                            </label>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            
            default:
                return null;
        }
    };

    // Handle category selection
    const handleCategoryClick = (categoryId) => {
        setActiveCategory(categoryId);
        // Clear selections when switching categories
        setSelectedEmails([]);
        setSelectAll(false);
        // Close all open emails when switching categories
        setOpenEmails([]);
        setActiveEmailId(null);
    };

    // Handle folder selection
    const handleFolderClick = (folderId) => {
        setActiveFolder(folderId);
        setActiveCategory('all'); // Reset to 'all' when switching folders
        setActiveSection(null); // Clear AI & Tools section
        // Clear selections when switching folders
        setSelectedEmails([]);
        setSelectAll(false);
        // Close all open emails when switching folders
        setOpenEmails([]);
        setActiveEmailId(null);
    };

    // Handle AI & Tools section selection
    const handleSectionClick = (sectionId) => {
        setActiveSection(sectionId);
        setActiveFolder(null); // Clear folder selection
        setActiveCategory('all'); // Reset category
        // Clear email-related state
        setSelectedEmails([]);
        setSelectAll(false);
        setOpenEmails([]);
        setActiveEmailId(null);
    };

    // Handle AI Panel toggle
    const handleAIPanelToggle = () => {
        setIsAIPanelVisible(!isAIPanelVisible);
        // If closing, also un-maximize
        if (isAIPanelVisible) {
            setIsAIPanelMaximized(false);
        }
    };

    // Handle AI Panel maximize
    const handleAIPanelMaximize = () => {
        setIsAIPanelMaximized(!isAIPanelMaximized);
    };

    // Handle AI Panel show (from header button)
    const handleShowAIPanel = () => {
        // Do nothing if already on AI Assistant section
        if (activeSection === 'ai-assistant') {
            return;
        }
        
        setIsAIPanelVisible(true);
        setIsAIPanelMaximized(false); // Reset maximize state when showing
        // Switch back to inbox if in another section
        if (activeSection) {
            setActiveSection(null);
            setActiveFolder('inbox');
        }
    };

    // Handle new email modal
    const handleNewEmailClick = () => {
        setIsNewEmailModalOpen(true);
    };

    const handleNewEmailClose = () => {
        setIsNewEmailModalOpen(false);
    };

    const handleEmailSend = (emailData) => {
        console.log('Sending email:', emailData);
        // Here you would typically send the email via API
        // For now, just log the data
    };

    const handleEmailSaveDraft = (emailData) => {
        console.log('Saving draft:', emailData);
        // Here you would typically save the draft via API
        // For now, just log the data
    };

    // Sample email data for different folders
    const allEmailData = {
        inbox: [
            {
                id: 1,
                sender: { name: 'Sarah Johnson', email: 'sarah@company.com', avatar: null },
                subject: 'Quarterly Report Meeting',
                preview: 'Hi team, I wanted to schedule our quarterly report meeting for next week. Please let me know your availability...',
                aiSummary: 'Meeting request for quarterly report next week. Requires team availability confirmation.',
                time: '2 min ago',
                isRead: false,
                isStarred: true,
                hasAttachment: true
            },
            {
                id: 2,
                sender: { name: 'Marketing Team', email: 'marketing@company.com', avatar: null },
                subject: 'New Campaign Results',
                preview: 'The latest email campaign has shown excellent results with a 25% open rate and 8% click-through rate...',
                aiSummary: 'Campaign performance: 25% open rate, 8% CTR, 15% improvement over previous campaign.',
                time: '1 hour ago',
                isRead: false,
                isStarred: false,
                hasAttachment: false
            },
            {
                id: 3,
                sender: { name: 'John Smith', email: 'john@client.com', avatar: null },
                subject: 'Project Update',
                preview: 'I wanted to give you a quick update on the project progress. We are currently ahead of schedule...',
                aiSummary: 'Project status update: ahead of schedule, positive progress report.',
                time: '3 hours ago',
                isRead: true,
                isStarred: false,
                hasAttachment: false
            },
            {
                id: 4,
                sender: { name: 'AI Assistant', email: 'ai@aomail.com', avatar: null },
                subject: 'Daily Email Summary',
                preview: 'Here is your daily email summary: 12 new emails, 3 important messages, 2 meeting requests...',
                time: '6 hours ago',
                isRead: true,
                isStarred: true,
                hasAttachment: false
            },
            {
                id: 5,
                sender: { name: 'Support Team', email: 'support@service.com', avatar: null },
                subject: 'Ticket #12345 Resolved',
                preview: 'Your support ticket has been resolved. Thank you for your patience while we worked on this issue...',
                aiSummary: 'Support ticket #12345 resolved successfully. Issue fixed.',
                time: '1 day ago',
                isRead: true,
                isStarred: false,
                hasAttachment: false
            }
        ],
        sent: [
            {
                id: 101,
                sender: { name: 'You', email: 'you@aomail.com', avatar: null },
                subject: 'Re: Project Timeline',
                preview: 'Thanks for the update. The timeline looks good. Let me know if you need any additional resources...',
                aiSummary: 'Response confirming project timeline and offering additional support.',
                time: '1 hour ago',
                isRead: true, // Sent emails are typically "read" by default
                isStarred: false,
                hasAttachment: false
            },
            {
                id: 102,
                sender: { name: 'You', email: 'you@aomail.com', avatar: null },
                subject: 'Meeting Follow-up',
                preview: 'Following up on our meeting yesterday. Here are the action items we discussed...',
                aiSummary: 'Meeting follow-up with action items and next steps.',
                time: '2 days ago',
                isRead: true, // Sent emails are typically "read" by default
                isStarred: false,
                hasAttachment: true
            },
            {
                id: 103,
                sender: { name: 'You', email: 'you@aomail.com', avatar: null },
                subject: 'Weekly Report',
                preview: 'Please find attached the weekly progress report for your review...',
                time: '3 days ago',
                isRead: false, // Maybe not confirmed as delivered/read by recipient
                isStarred: true,
                hasAttachment: true
            }
        ],
        drafts: [
            {
                id: 201,
                sender: { name: 'You', email: 'you@aomail.com', avatar: null },
                subject: 'Draft: Budget Proposal',
                preview: 'I am writing to propose the budget for the upcoming quarter...',
                aiSummary: 'Draft budget proposal for next quarter review.',
                time: '3 hours ago',
                isRead: false, // Drafts are typically unread/unfinished
                isStarred: false,
                hasAttachment: false
            },
            {
                id: 202,
                sender: { name: 'You', email: 'you@aomail.com', avatar: null },
                subject: 'Draft: Team Meeting Agenda',
                preview: 'Agenda for next week team meeting: 1. Project updates 2. Budget review...',
                time: '1 day ago',
                isRead: true, // This draft has been reviewed
                isStarred: false,
                hasAttachment: false
            },
            {
                id: 203,
                sender: { name: 'You', email: 'you@aomail.com', avatar: null },
                subject: 'Draft: Client Presentation',
                preview: 'Thank you for considering our proposal. We are excited to present our solution...',
                aiSummary: 'Draft client presentation with solution overview.',
                time: '2 days ago',
                isRead: false, // Unfinished draft
                isStarred: false,
                hasAttachment: true
            }
        ],
        archive: [
            {
                id: 301,
                sender: { name: 'HR Department', email: 'hr@company.com', avatar: null },
                subject: 'Annual Review Completed',
                preview: 'Your annual performance review has been completed and filed...',
                aiSummary: 'Annual performance review completion notification.',
                time: '1 week ago',
                isRead: true,
                isStarred: false,
                hasAttachment: false
            },
            {
                id: 302,
                sender: { name: 'Finance Team', email: 'finance@company.com', avatar: null },
                subject: 'Q3 Expense Report',
                preview: 'Your Q3 expense report has been processed and approved...',
                time: '2 weeks ago',
                isRead: false, // Archived but never read
                isStarred: true,
                hasAttachment: true
            }
        ],
        trash: [
            {
                id: 401,
                sender: { name: 'Spam Sender', email: 'spam@example.com', avatar: null },
                subject: 'You have won $1,000,000!',
                preview: 'Congratulations! You have been selected as our lucky winner...',
                time: '3 days ago',
                isRead: false,
                isStarred: false,
                hasAttachment: false
            },
            {
                id: 402,
                sender: { name: 'Newsletter', email: 'news@oldsite.com', avatar: null },
                subject: 'Unsubscribe Confirmation',
                preview: 'You have been successfully unsubscribed from our mailing list...',
                time: '1 week ago',
                isRead: true, // Read before deleting
                isStarred: false,
                hasAttachment: false
            }
        ],
        starred: [
            {
                id: 1, // Same as inbox email 1
                sender: { name: 'Sarah Johnson', email: 'sarah@company.com', avatar: null },
                subject: 'Quarterly Report Meeting',
                preview: 'Hi team, I wanted to schedule our quarterly report meeting for next week. Please let me know your availability...',
                aiSummary: 'Meeting request for quarterly report next week. Requires team availability confirmation.',
                time: '2 min ago',
                isRead: false,
                isStarred: true,
                hasAttachment: true
            },
            {
                id: 4, // Same as inbox email 4
                sender: { name: 'AI Assistant', email: 'ai@aomail.com', avatar: null },
                subject: 'Daily Email Summary',
                preview: 'Here is your daily email summary: 12 new emails, 3 important messages, 2 meeting requests...',
                time: '6 hours ago',
                isRead: true,
                isStarred: true,
                hasAttachment: false
            },
            {
                id: 103, // From sent folder
                sender: { name: 'You', email: 'you@aomail.com', avatar: null },
                subject: 'Weekly Report',
                preview: 'Please find attached the weekly progress report for your review...',
                time: '3 days ago',
                isRead: false,
                isStarred: true,
                hasAttachment: true
            },
            {
                id: 302, // From archive folder
                sender: { name: 'Finance Team', email: 'finance@company.com', avatar: null },
                subject: 'Q3 Expense Report',
                preview: 'Your Q3 expense report has been processed and approved...',
                time: '2 weeks ago',
                isRead: false,
                isStarred: true,
                hasAttachment: true
            }
        ]
    };

    // Get current folder emails
    const currentFolderEmails = allEmailData[activeFolder] || [];

    // Filter emails based on active category
    const getFilteredEmails = () => {
        switch (activeCategory) {
            case 'read':
                return currentFolderEmails.filter(email => email.isRead);
            case 'unread':
                return currentFolderEmails.filter(email => !email.isRead);
            case 'all':
            default:
                return currentFolderEmails;
        }
    };

    const filteredEmails = getFilteredEmails();

    // Calculate category counts based on current folder
    const allCount = currentFolderEmails.length;
    const readCount = currentFolderEmails.filter(email => email.isRead).length;
    const unreadCount = currentFolderEmails.filter(email => !email.isRead).length;

    // Calculate folder counts
    const folderCounts = {
        inbox: allEmailData.inbox.filter(email => !email.isRead).length, // Unread count for inbox
        sent: allEmailData.sent.length,
        drafts: allEmailData.drafts.length,
        archive: allEmailData.archive.length,
        trash: allEmailData.trash.length,
        starred: allEmailData.starred.length
    };
    // Sample notifications data
    const sampleNotifications = [
        {
            title: "New email from Sarah Johnson",
            message: "Regarding the quarterly report meeting",
            time: "2 minutes ago",
            read: false
        },
        {
            title: "AI Assistant completed analysis",
            message: "Your inbox has been categorized",
            time: "1 hour ago",
            read: false
        },
        {
            title: "Bulk email sent successfully",
            message: "Campaign sent to 150 recipients",
            time: "3 hours ago",
            read: true
        }
    ];

    const sampleUser = {
        name: "John Doe",
        email: "john.doe@aomail.com",
        avatar: null
    };

    // Sample categories data with dynamic counts
    const categories = [
        { id: 'all', name: 'All', icon: 'fas fa-inbox', count: allCount },
        { id: 'read', name: 'Read', icon: 'fas fa-envelope-open', count: readCount },
        { id: 'unread', name: 'Unread', icon: 'fas fa-envelope', count: unreadCount }
    ];

    return (
        <>
            <Head title={title} />
            <div className="flex h-screen bg-gray-50 w-screen overflow-hidden">
                {/* Sidebar */}
                <div className="w-60 bg-white border-r border-gray-200 flex flex-col">
                    {/* Logo Section */}
                    <div className="p-4 border-b border-gray-200">
                        <div className="flex items-center gap-3">
                            <i className="fas fa-envelope-open-text text-2xl text-indigo-600"></i>
                            <span className="text-xl font-bold text-gray-900">Aomail</span>
                        </div>
                    </div>
                    
                    {/* New Email Button */}
                    <div className="p-4">
                        <Button 
                            icon="fas fa-pen" 
                            text="New Email" 
                            variant="primary"
                            size="lg"
                            className="w-full"
                            onClick={handleNewEmailClick}
                        />
                    </div>
                    
                    {/* Navigation Items */}
                    <nav className="flex-1 px-4">
                        <div className="space-y-1">
                            <SidebarItem 
                                icon="fas fa-inbox" 
                                text="Inbox" 
                                badge={folderCounts.inbox > 0 ? folderCounts.inbox.toString() : null}
                                isActive={activeFolder === 'inbox'}
                                onClick={() => handleFolderClick('inbox')}
                            />
                            <SidebarItem 
                                icon="fas fa-paper-plane" 
                                text="Sent" 
                                badge={folderCounts.sent > 0 ? folderCounts.sent.toString() : null}
                                isActive={activeFolder === 'sent'}
                                onClick={() => handleFolderClick('sent')}
                            />
                            <SidebarItem 
                                icon="fas fa-file-alt" 
                                text="Drafts" 
                                badge={folderCounts.drafts > 0 ? folderCounts.drafts.toString() : null}
                                isActive={activeFolder === 'drafts'}
                                onClick={() => handleFolderClick('drafts')}
                            />
                            <SidebarItem 
                                icon="fas fa-archive" 
                                text="Archive" 
                                badge={folderCounts.archive > 0 ? folderCounts.archive.toString() : null}
                                isActive={activeFolder === 'archive'}
                                onClick={() => handleFolderClick('archive')}
                            />
                            <SidebarItem 
                                icon="fas fa-trash" 
                                text="Trash" 
                                badge={folderCounts.trash > 0 ? folderCounts.trash.toString() : null}
                                isActive={activeFolder === 'trash'}
                                onClick={() => handleFolderClick('trash')}
                            />
                            <SidebarItem 
                                icon="fas fa-star" 
                                text="Starred" 
                                badge={folderCounts.starred > 0 ? folderCounts.starred.toString() : null}
                                isActive={activeFolder === 'starred'}
                                onClick={() => handleFolderClick('starred')}
                            />
                        </div>
                        
                        {/* Divider */}
                        <div className="border-t border-gray-200 my-4"></div>
                        
                        {/* AI & Tools Section */}
                        <div className="space-y-1">
                            <SidebarItem 
                                icon="fas fa-magic-wand-sparkles" 
                                text="AI Assistant" 
                                isActive={activeSection === 'ai-assistant'}
                                onClick={() => handleSectionClick('ai-assistant')}
                            />
                            <SidebarItem 
                                icon="fas fa-chart-bar" 
                                text="Analytics" 
                                isActive={activeSection === 'analytics'}
                                onClick={() => handleSectionClick('analytics')}
                            />
                            <SidebarItem 
                                icon="fas fa-users" 
                                text="Bulk Messaging" 
                                isActive={activeSection === 'bulk-messaging'}
                                onClick={() => handleSectionClick('bulk-messaging')}
                            />
                            <SidebarItem 
                                icon="fas fa-tags" 
                                text="Email Categories" 
                                isActive={activeSection === 'email-categories'}
                                onClick={() => handleSectionClick('email-categories')}
                            />
                            <SidebarItem 
                                icon="fas fa-cog" 
                                text="Settings" 
                                isActive={activeSection === 'settings'}
                                onClick={() => handleSectionClick('settings')}
                            />
                        </div>
                    </nav>
                </div>

                {/* Main Content Area */}
                <div className="flex-1 flex flex-col">
                    {/* Header */}
                    <div className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
                        <div className="flex-1 max-w-2xl">
                            <SearchBar 
                                placeholder="Search emails, contacts..."
                                onSearch={(query) => console.log('Search:', query)}
                            />
                        </div>
                        
                        <div className="flex items-center gap-4">
                            {/* AI Assistant Button */}
                            <button
                                onClick={handleShowAIPanel}
                                className="p-2 text-gray-500 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors duration-200"
                                title="AI Assistant"
                            >
                                <i className="fas fa-magic-wand-sparkles text-lg"></i>
                            </button>
                            
                            <NotificationBell 
                                count={2}
                                notifications={sampleNotifications}
                                onNotificationClick={(notification) => console.log('Notification clicked:', notification)}
                                onMarkAllRead={() => console.log('Mark all read')}
                            />
                            <UserProfile 
                                user={sampleUser}
                                onProfileClick={() => console.log('Profile clicked')}
                                onSettingsClick={() => console.log('Settings clicked')}
                                onLogoutClick={() => console.log('Logout clicked')}
                            />
                        </div>
                    </div>

                    {/* Content Area with AI Panel */}
                    <div className="flex-1 flex overflow-hidden">
                        {/* Show AI Panel maximized - covers entire email area */}
                        {isAIPanelMaximized && isAIPanelVisible && activeSection !== 'ai-assistant' ? (
                            <AIPanel 
                                activeEmail={activeEmail}
                                onToggle={handleAIPanelToggle}
                                onMaximize={handleAIPanelMaximize}
                                isMaximized={isAIPanelMaximized}
                                className="flex-1"
                            />
                        ) : (
                            <>
                                {/* Left Content Area - only show when AI panel is not maximized */}
                                <div className="flex-1 flex flex-col">
                                    {/* Categories - only show for email folders */}
                                    {!activeSection && (
                                        <div className="h-12 bg-white border-b border-gray-200 flex items-center px-6 gap-4">
                                            {categories.map((category) => (
                                                <Category
                                                    key={category.id}
                                                    icon={category.icon}
                                                    name={category.name}
                                                    count={category.count}
                                                    isActive={activeCategory === category.id}
                                                    onClick={() => handleCategoryClick(category.id)}
                                                />
                                            ))}
                                        </div>
                                    )}

                                    {/* Email Content Area */}
                                    <div className="flex-1 flex overflow-hidden">
                        {/* Show AI & Tools section content */}
                        {activeSection ? (
                            renderSectionContent()
                        ) : (
                            /* Conditional Layout based on email selection */
                            !activeEmail ? (
                                /* Full Width Email List when no email selected */
                                <div className="flex-1 bg-white flex flex-col">
                                    {/* Email List Header */}
                                    <div className="h-12 border-b border-gray-200 flex items-center justify-between px-4">
                                        <div className="flex items-center gap-3">
                                            {/* Select All Checkbox */}
                                            <input 
                                                type="checkbox" 
                                                checked={selectAll}
                                                className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                                                onChange={(e) => handleSelectAll(e.target.checked)}
                                            />
                                            
                                            {/* Refresh Button */}
                                            <button 
                                                className="p-1 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded"
                                                onClick={() => console.log('Refresh clicked')}
                                                title="Refresh"
                                            >
                                                <i className="fas fa-sync-alt text-sm"></i>
                                            </button>
                                        </div>
                                        
                                        <div className="flex items-center gap-2">
                                            {/* Archive Button */}
                                            <button 
                                                className="p-1 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded"
                                                onClick={() => console.log('Archive clicked')}
                                                title="Archive"
                                            >
                                                <i className="fas fa-archive text-sm"></i>
                                            </button>
                                            
                                            {/* Report Spam Button */}
                                            <button 
                                                className="p-1 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded"
                                                onClick={() => console.log('Report spam clicked')}
                                                title="Report Spam"
                                            >
                                                <i className="fas fa-exclamation-triangle text-sm"></i>
                                            </button>
                                            
                                            {/* Delete Button */}
                                            <button 
                                                className="p-1 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded"
                                                onClick={() => console.log('Delete clicked')}
                                                title="Delete"
                                            >
                                                <i className="fas fa-trash text-sm"></i>
                                            </button>
                                            
                                            {/* Mark as Read Button */}
                                            <button 
                                                className="p-1 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded"
                                                onClick={() => console.log('Mark as read clicked')}
                                                title="Mark as Read"
                                            >
                                                <i className="fas fa-envelope-open text-sm"></i>
                                            </button>
                                            
                                            {/* More Actions Dropdown */}
                                            <button 
                                                className="p-1 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded"
                                                onClick={() => console.log('More actions clicked')}
                                                title="More Actions"
                                            >
                                                <i className="fas fa-ellipsis-v text-sm"></i>
                                            </button>
                                        </div>
                                    </div>
                                    {/* Full Width Email List Content */}
                                    <div className="flex-1 overflow-y-auto">
                                        <EmailList 
                                            emails={filteredEmails}
                                            selectedEmails={selectedEmails}
                                            onEmailSelect={handleEmailSelect}
                                            onEmailClick={handleEmailClick}
                                            activeEmailId={activeEmailId}
                                        />
                                    </div>
                                </div>
                            ) : (
                                /* Split View when email is selected */
                                <>
                                    {/* Email List Section */}
                                    <div className="w-96 bg-white border-r border-gray-200 flex flex-col">
                                        {/* Email List Header */}
                                        <div className="h-12 border-b border-gray-200 flex items-center justify-between px-4">
                                            <div className="flex items-center gap-3">
                                                {/* Select All Checkbox */}
                                                <input 
                                                    type="checkbox" 
                                                    checked={selectAll}
                                                    className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                                                    onChange={(e) => handleSelectAll(e.target.checked)}
                                                />
                                                
                                                {/* Refresh Button */}
                                                <button 
                                                    className="p-1 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded"
                                                    onClick={() => console.log('Refresh clicked')}
                                                    title="Refresh"
                                                >
                                                    <i className="fas fa-sync-alt text-sm"></i>
                                                </button>
                                            </div>
                                            
                                            <div className="flex items-center gap-2">
                                                {/* Archive Button */}
                                                <button 
                                                    className="p-1 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded"
                                                    onClick={() => console.log('Archive clicked')}
                                                    title="Archive"
                                                >
                                                    <i className="fas fa-archive text-sm"></i>
                                                </button>
                                                
                                                {/* Report Spam Button */}
                                                <button 
                                                    className="p-1 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded"
                                                    onClick={() => console.log('Report spam clicked')}
                                                    title="Report Spam"
                                                >
                                                    <i className="fas fa-exclamation-triangle text-sm"></i>
                                                </button>
                                                
                                                {/* Delete Button */}
                                                <button 
                                                    className="p-1 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded"
                                                    onClick={() => console.log('Delete clicked')}
                                                    title="Delete"
                                                >
                                                    <i className="fas fa-trash text-sm"></i>
                                                </button>
                                                
                                                {/* Mark as Read Button */}
                                                <button 
                                                    className="p-1 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded"
                                                    onClick={() => console.log('Mark as read clicked')}
                                                    title="Mark as Read"
                                                >
                                                    <i className="fas fa-envelope-open text-sm"></i>
                                                </button>
                                                
                                                {/* More Actions Dropdown */}
                                                <button 
                                                    className="p-1 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded"
                                                    onClick={() => console.log('More actions clicked')}
                                                    title="More Actions"
                                                >
                                                    <i className="fas fa-ellipsis-v text-sm"></i>
                                                </button>
                                            </div>
                                        </div>
                                        {/* Email List Content */}
                                        <div className="flex-1 overflow-y-auto">
                                            <EmailList 
                                                emails={filteredEmails}
                                                selectedEmails={selectedEmails}
                                                onEmailSelect={handleEmailSelect}
                                                onEmailClick={handleEmailClick}
                                                activeEmailId={activeEmailId}
                                            />
                                        </div>
                                    </div>

                                    {/* Email Viewer Section */}
                                    <div className="flex-1 bg-white flex flex-col min-w-0 overflow-hidden h-full">
                                        {/* Email Tabs */}
                                        <EmailTabs 
                                            openEmails={openEmails}
                                            activeEmailId={activeEmailId}
                                            onTabClick={handleTabClick}
                                            onTabClose={handleTabClose}
                                        />
                                        
                                        {/* Email Content */}
                                        <EmailViewer 
                                            email={activeEmail}
                                            className="flex-1 min-h-0"
                                        />
                                    </div>
                                </>
                            )
                        )}
                            </div>
                        </div>

                        {/* AI Assistant Section - show when visible, not maximized, and not in AI Assistant section */}
                        {isAIPanelVisible && !isAIPanelMaximized && activeSection !== 'ai-assistant' && (
                            <AIPanel 
                                activeEmail={activeEmail}
                                onToggle={handleAIPanelToggle}
                                onMaximize={handleAIPanelMaximize}
                                isMaximized={isAIPanelMaximized}
                            />
                        )}
                            </>
                        )}
                    </div>
                </div>
            </div>

            {/* New Email Modal */}
            <NewEmailModal
                isOpen={isNewEmailModalOpen}
                onClose={handleNewEmailClose}
                onSend={handleEmailSend}
                onSaveDraft={handleEmailSaveDraft}
            />
        </>
    );
}