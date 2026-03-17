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

export default function AppLayout({ children, title }) {
    const [selectedEmails, setSelectedEmails] = React.useState([]);
    const [selectAll, setSelectAll] = React.useState(false);
    const [openEmails, setOpenEmails] = React.useState([]);
    const [activeEmailId, setActiveEmailId] = React.useState(null);

    const handleEmailSelect = (email, isSelected) => {
        if (isSelected) {
            setSelectedEmails(prev => [...prev, email.id]);
        } else {
            setSelectedEmails(prev => prev.filter(id => id !== email.id));
        }
    };

    const handleSelectAll = (checked) => {
        setSelectAll(checked);
        if (checked) {
            // Select all email IDs (1-5 based on sample data)
            setSelectedEmails([1, 2, 3, 4, 5]);
        } else {
            setSelectedEmails([]);
        }
    };

    const handleEmailClick = (email) => {
        // Add email to open tabs if not already open
        if (!openEmails.find(openEmail => openEmail.id === email.id)) {
            setOpenEmails(prev => [...prev, email]);
        }
        // Set as active email
        setActiveEmailId(email.id);
    };

    const handleTabClick = (email) => {
        setActiveEmailId(email.id);
    };

    const handleTabClose = (email) => {
        setOpenEmails(prev => prev.filter(openEmail => openEmail.id !== email.id));
        // If closing the active tab, set active to the first remaining tab or null
        if (activeEmailId === email.id) {
            const remainingEmails = openEmails.filter(openEmail => openEmail.id !== email.id);
            setActiveEmailId(remainingEmails.length > 0 ? remainingEmails[0].id : null);
        }
    };

    // Get the currently active email
    const activeEmail = openEmails.find(email => email.id === activeEmailId) || null;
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

    // Sample categories data
    const categories = [
        { id: 'all', name: 'All', icon: 'fas fa-inbox', count: 45 },
        { id: 'read', name: 'Read', icon: 'fas fa-envelope-open', count: 33 },
        { id: 'unread', name: 'Unread', icon: 'fas fa-envelope', count: 12 }
    ];

    return (
        <>
            <Head title={title} />
            <div className="flex h-screen bg-gray-50">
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
                            onClick={() => console.log('New Email clicked')}
                        />
                    </div>
                    
                    {/* Navigation Items */}
                    <nav className="flex-1 px-4">
                        <div className="space-y-1">
                            <SidebarItem 
                                icon="fas fa-inbox" 
                                text="Inbox" 
                                badge="12"
                                isActive={true}
                                onClick={() => console.log('Inbox clicked')}
                            />
                            <SidebarItem 
                                icon="fas fa-paper-plane" 
                                text="Sent" 
                                onClick={() => console.log('Sent clicked')}
                            />
                            <SidebarItem 
                                icon="fas fa-file-alt" 
                                text="Drafts" 
                                badge="3"
                                onClick={() => console.log('Drafts clicked')}
                            />
                            <SidebarItem 
                                icon="fas fa-archive" 
                                text="Archive" 
                                onClick={() => console.log('Archive clicked')}
                            />
                            <SidebarItem 
                                icon="fas fa-trash" 
                                text="Trash" 
                                onClick={() => console.log('Trash clicked')}
                            />
                            <SidebarItem 
                                icon="fas fa-star" 
                                text="Starred" 
                                badge="5"
                                onClick={() => console.log('Starred clicked')}
                            />
                        </div>
                        
                        {/* Divider */}
                        <div className="border-t border-gray-200 my-4"></div>
                        
                        {/* AI & Tools Section */}
                        <div className="space-y-1">
                            <SidebarItem 
                                icon="fas fa-robot" 
                                text="AI Assistant" 
                                onClick={() => console.log('AI Assistant clicked')}
                            />
                            <SidebarItem 
                                icon="fas fa-chart-bar" 
                                text="Analytics" 
                                onClick={() => console.log('Analytics clicked')}
                            />
                            <SidebarItem 
                                icon="fas fa-users" 
                                text="Bulk Messaging" 
                                onClick={() => console.log('Bulk Messaging clicked')}
                            />
                            <SidebarItem 
                                icon="fas fa-tags" 
                                text="Email Categories" 
                                onClick={() => console.log('Email Categories clicked')}
                            />
                            <SidebarItem 
                                icon="fas fa-cog" 
                                text="Settings" 
                                onClick={() => console.log('Settings clicked')}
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
                                placeholder="Search emails, contacts, or use AI..."
                                onSearch={(query) => console.log('Search:', query)}
                                onAISearch={(query) => console.log('AI Search:', query)}
                            />
                        </div>
                        
                        <div className="flex items-center gap-4">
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

                    {/* Categories */}
                    <div className="h-12 bg-white border-b border-gray-200 flex items-center px-6 gap-4">
                        {categories.map((category) => (
                            <Category
                                key={category.id}
                                icon={category.icon}
                                name={category.name}
                                count={category.count}
                                isActive={category.id === 'all'}
                                onClick={() => console.log('Category clicked:', category.name)}
                            />
                        ))}
                    </div>

                    {/* Email Content Area */}
                    <div className="flex-1 flex">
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
                                    selectedEmails={selectedEmails}
                                    onEmailSelect={handleEmailSelect}
                                    onEmailClick={handleEmailClick}
                                    activeEmailId={activeEmailId}
                                />
                            </div>
                        </div>

                        {/* Email Viewer Section */}
                        <div className="flex-1 bg-white flex flex-col">
                            {/* Email View Header */}
                            <div className="h-12 border-b border-gray-200 flex items-center justify-end px-6">
                                {/* Action Buttons */}
                                {activeEmail && (
                                    <div className="flex items-center gap-3">
                                        <button
                                            onClick={() => console.log('Reply to:', activeEmail.subject)}
                                            className="px-3 py-1.5 text-xs bg-indigo-600 text-white rounded hover:bg-indigo-700 transition-colors duration-200 flex items-center gap-1.5 h-8 whitespace-nowrap"
                                            title="Reply"
                                        >
                                            <i className="fas fa-reply text-xs"></i>
                                            Reply
                                        </button>
                                        <button
                                            onClick={() => console.log('Reply All to:', activeEmail.subject)}
                                            className="px-3 py-1.5 text-xs text-gray-600 border border-gray-300 rounded hover:bg-gray-50 transition-colors duration-200 flex items-center gap-1.5 h-8 whitespace-nowrap"
                                            title="Reply All"
                                        >
                                            <i className="fas fa-reply-all text-xs"></i>
                                            Reply All
                                        </button>
                                        <button
                                            onClick={() => console.log('Forward:', activeEmail.subject)}
                                            className="px-3 py-1.5 text-xs text-gray-600 border border-gray-300 rounded hover:bg-gray-50 transition-colors duration-200 flex items-center gap-1.5 h-8 whitespace-nowrap"
                                            title="Forward"
                                        >
                                            <i className="fas fa-share text-xs"></i>
                                            Forward
                                        </button>
                                        <button
                                            onClick={() => console.log('AI Reply to:', activeEmail.subject)}
                                            className="px-3 py-1.5 text-xs bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded hover:from-purple-600 hover:to-indigo-700 transition-all duration-200 flex items-center gap-1.5 h-8 whitespace-nowrap"
                                            title="AI Reply"
                                        >
                                            <i className="fas fa-magic-wand-sparkles text-xs"></i>
                                            AI Reply
                                        </button>
                                        <div className="border-l border-gray-300 h-5 mx-3"></div>
                                        <button
                                            onClick={() => console.log('Archive:', activeEmail.subject)}
                                            className="p-1.5 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded h-8 w-8 flex items-center justify-center"
                                            title="Archive"
                                        >
                                            <i className="fas fa-archive text-xs"></i>
                                        </button>
                                        <button
                                            onClick={() => console.log('Delete:', activeEmail.subject)}
                                            className="p-1.5 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded h-8 w-8 flex items-center justify-center"
                                            title="Delete"
                                        >
                                            <i className="fas fa-trash text-xs"></i>
                                        </button>
                                        <button
                                            onClick={() => console.log('Mark as spam:', activeEmail.subject)}
                                            className="p-1.5 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded h-8 w-8 flex items-center justify-center"
                                            title="Mark as Spam"
                                        >
                                            <i className="fas fa-exclamation-triangle text-xs"></i>
                                        </button>
                                    </div>
                                )}
                            </div>
                            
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
                            />
                        </div>
                    </div>
                </div>

                {/* AI Assistant Section */}
                <div className="w-80 bg-white border-l border-gray-200 flex flex-col">
                    <div className="p-4 border-b border-gray-200">
                        <div className="text-center text-gray-600 font-medium">ai assistant section</div>
                    </div>
                    <div className="flex-1"></div>
                </div>
            </div>
        </>
    );
}