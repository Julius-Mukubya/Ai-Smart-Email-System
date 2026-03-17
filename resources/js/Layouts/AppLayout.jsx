import { Head } from '@inertiajs/react';
import React from 'react';
import Button from '../Components/UI/Button';
import SidebarItem from '../Components/UI/SidebarItem';
import SearchBar from '../Components/UI/SearchBar';
import NotificationBell from '../Components/UI/NotificationBell';
import UserProfile from '../Components/UI/UserProfile';
import Category from '../Components/UI/Category';
import EmailList from '../Components/Email/EmailList';

export default function AppLayout({ children, title }) {
    const [selectedEmails, setSelectedEmails] = React.useState([]);
    const [selectAll, setSelectAll] = React.useState(false);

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
                                    onEmailClick={(email) => console.log('Email clicked:', email.subject)}
                                    activeEmailId={null}
                                />
                            </div>
                        </div>

                        {/* Email Viewer Section */}
                        <div className="flex-1 bg-white flex flex-col">
                            {/* Email View Header */}
                            <div className="h-12 border-b border-gray-200 flex items-center justify-center">
                                <div className="text-gray-600 font-medium">email view header</div>
                            </div>
                            
                            {/* Small Empty Row */}
                            <div className="h-12 border-b border-gray-200"></div>
                            
                            {/* Email View Content */}
                            <div className="flex-1 flex items-center justify-center">
                                {children}
                            </div>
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