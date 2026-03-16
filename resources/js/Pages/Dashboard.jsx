import { useState } from 'react';
import AppLayout from '../Layouts/AppLayout';

export default function Dashboard() {
    const [selectedEmail, setSelectedEmail] = useState(null);
    const [selectedCategory, setSelectedCategory] = useState('important');

    const emails = [
        {
            id: 1,
            sender: 'John Smith',
            email: 'john@company.com',
            subject: 'Project Update - Q1 Review Meeting',
            preview: 'Hi team, I wanted to share the latest updates on our Q1 project review. We\'ve made significant progress...',
            time: '2:30 PM',
            labels: ['work', 'urgent'],
            unread: true,
            aiSummary: 'Meeting scheduled for Q1 review, requires preparation of project reports'
        },
        {
            id: 2,
            sender: 'Sarah Johnson',
            email: 'sarah@marketing.com',
            subject: 'New Campaign Performance Report',
            preview: 'The latest campaign metrics are in! Our conversion rate has improved by 23% compared to last month...',
            time: '1:15 PM',
            labels: ['marketing'],
            unread: false,
            aiSummary: 'Campaign performance improved, 23% increase in conversions'
        },
        {
            id: 3,
            sender: 'GitHub',
            email: 'noreply@github.com',
            subject: '[aomail-app] New pull request opened',
            preview: 'A new pull request has been opened in your repository. Please review the changes...',
            time: '11:45 AM',
            labels: ['dev'],
            unread: false,
            aiSummary: 'Code review required for new pull request'
        }
    ];

    const categories = [
        { id: 'important', name: 'Important', count: 5, icon: 'fas fa-star' },
        { id: 'informative', name: 'Informative', count: 7, icon: 'fas fa-info-circle' },
        { id: 'useless', name: 'Useless', count: 15, icon: 'fas fa-trash-alt' }
    ];

    const labelColors = {
        work: 'bg-blue-100 text-blue-800',
        urgent: 'bg-red-100 text-red-800',
        marketing: 'bg-green-100 text-green-800',
        dev: 'bg-purple-100 text-purple-800'
    };

    return (
        <AppLayout title="Dashboard">
            <div className="flex h-screen bg-gray-50">
                {/* Sidebar */}
                <div className="w-60 bg-white shadow-sm border-r border-gray-200 flex flex-col">
                    {/* Compose Button */}
                    <div className="p-4">
                        <button className="w-full bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors flex items-center justify-center">
                            <i className="fas fa-pen mr-2"></i>
                            New Email
                        </button>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 px-2">
                        <ul className="space-y-1">
                            <li>
                                <a href="#" className="bg-indigo-50 text-indigo-700 group flex items-center px-3 py-2 text-sm font-medium rounded-md">
                                    <i className="fas fa-inbox mr-3 w-5"></i>
                                    Inbox
                                    <span className="ml-auto bg-red-500 text-white text-xs px-2 py-1 rounded-full">12</span>
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-700 hover:bg-gray-50 group flex items-center px-3 py-2 text-sm font-medium rounded-md">
                                    <i className="fas fa-robot mr-3 w-5"></i>
                                    AI Assistant
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-700 hover:bg-gray-50 group flex items-center px-3 py-2 text-sm font-medium rounded-md">
                                    <i className="fas fa-chart-bar mr-3 w-5"></i>
                                    Analytics
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-700 hover:bg-gray-50 group flex items-center px-3 py-2 text-sm font-medium rounded-md">
                                    <i className="fas fa-paper-plane mr-3 w-5"></i>
                                    Bulk Messaging
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-700 hover:bg-gray-50 group flex items-center px-3 py-2 text-sm font-medium rounded-md">
                                    <i className="fas fa-tags mr-3 w-5"></i>
                                    Labels
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-700 hover:bg-gray-50 group flex items-center px-3 py-2 text-sm font-medium rounded-md">
                                    <i className="fas fa-filter mr-3 w-5"></i>
                                    Rules
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-700 hover:bg-gray-50 group flex items-center px-3 py-2 text-sm font-medium rounded-md">
                                    <i className="fas fa-search mr-3 w-5"></i>
                                    Search
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-700 hover:bg-gray-50 group flex items-center px-3 py-2 text-sm font-medium rounded-md">
                                    <i className="fas fa-cog mr-3 w-5"></i>
                                    Settings
                                </a>
                            </li>
                        </ul>
                    </nav>
                </div>

                {/* Main Content */}
                <div className="flex-1 flex flex-col">
                    {/* Search Bar */}
                    <div className="bg-white border-b border-gray-200 px-6 py-4">
                        <div className="flex items-center space-x-4">
                            <div className="flex-1 relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <i className="fas fa-search text-gray-400"></i>
                                </div>
                                <input
                                    type="text"
                                    className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-gray-50 placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
                                    placeholder="Search emails or ask AI questions..."
                                />
                                <button className="absolute inset-y-0 right-0 pr-3 flex items-center">
                                    <i className="fas fa-magic text-indigo-600"></i>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Category Tabs */}
                    <div className="bg-white border-b border-gray-200 px-6">
                        <div className="flex space-x-8">
                            {categories.map((category) => (
                                <button
                                    key={category.id}
                                    onClick={() => setSelectedCategory(category.id)}
                                    className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                                        selectedCategory === category.id
                                            ? 'border-indigo-500 text-indigo-600'
                                            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                    }`}
                                >
                                    <i className={category.icon}></i>
                                    <span>{category.name}</span>
                                    <span className={`px-2 py-1 text-xs rounded-full ${
                                        selectedCategory === category.id
                                            ? 'bg-indigo-100 text-indigo-600'
                                            : 'bg-gray-100 text-gray-600'
                                    }`}>
                                        {category.count}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Email Content */}
                    <div className="flex-1 flex">
                        {/* Email List */}
                        <div className="w-96 bg-white border-r border-gray-200 flex flex-col">
                            {/* List Header */}
                            <div className="px-4 py-3 border-b border-gray-200 flex items-center justify-between">
                                <div className="flex items-center space-x-2">
                                    <input type="checkbox" className="rounded border-gray-300" />
                                    <button className="p-1 text-gray-400 hover:text-gray-600">
                                        <i className="fas fa-archive"></i>
                                    </button>
                                    <button className="p-1 text-gray-400 hover:text-gray-600">
                                        <i className="fas fa-trash"></i>
                                    </button>
                                </div>
                                <select className="text-sm border-gray-300 rounded">
                                    <option>Sort by Date</option>
                                    <option>Sort by Sender</option>
                                    <option>Sort by Subject</option>
                                </select>
                            </div>

                            {/* Email Items */}
                            <div className="flex-1 overflow-y-auto">
                                {emails.map((email) => (
                                    <div
                                        key={email.id}
                                        onClick={() => setSelectedEmail(email)}
                                        className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 ${
                                            selectedEmail?.id === email.id ? 'bg-blue-50 border-l-4 border-l-indigo-500' : ''
                                        } ${email.unread ? 'bg-white font-medium' : 'bg-gray-50'}`}
                                    >
                                        <div className="flex items-start space-x-3">
                                            <input type="checkbox" className="mt-1 rounded border-gray-300" />
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center justify-between">
                                                    <div>
                                                        <p className="text-sm font-medium text-gray-900">{email.sender}</p>
                                                        <p className="text-xs text-gray-500">{email.email}</p>
                                                    </div>
                                                    <div className="text-right">
                                                        <p className="text-xs text-gray-500">{email.time}</p>
                                                        <div className="flex space-x-1 mt-1">
                                                            {email.labels.map((label) => (
                                                                <span
                                                                    key={label}
                                                                    className={`px-2 py-1 text-xs rounded-full ${labelColors[label]}`}
                                                                >
                                                                    {label}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>
                                                <p className="text-sm font-medium text-gray-900 mt-1">{email.subject}</p>
                                                <p className="text-sm text-gray-600 mt-1 line-clamp-2">{email.preview}</p>
                                                <div className="mt-2 p-2 bg-blue-50 rounded border-l-4 border-l-blue-400">
                                                    <div className="flex items-center space-x-2">
                                                        <i className="fas fa-robot text-blue-600 text-xs"></i>
                                                        <span className="text-xs text-blue-800">{email.aiSummary}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Email Viewer */}
                        <div className="flex-1 bg-white flex flex-col">
                            {selectedEmail ? (
                                <>
                                    {/* Email Actions */}
                                    <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                                        <div className="flex space-x-2">
                                            <button className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 flex items-center">
                                                <i className="fas fa-reply mr-2"></i>
                                                Reply
                                            </button>
                                            <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-50 flex items-center">
                                                <i className="fas fa-reply-all mr-2"></i>
                                                Reply All
                                            </button>
                                            <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-50 flex items-center">
                                                <i className="fas fa-forward mr-2"></i>
                                                Forward
                                            </button>
                                            <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-md hover:from-purple-700 hover:to-blue-700 flex items-center">
                                                <i className="fas fa-robot mr-2"></i>
                                                AI Reply
                                            </button>
                                        </div>
                                        <div className="flex space-x-1">
                                            <button className="p-2 text-gray-400 hover:text-gray-600">
                                                <i className="fas fa-archive"></i>
                                            </button>
                                            <button className="p-2 text-gray-400 hover:text-gray-600">
                                                <i className="fas fa-trash"></i>
                                            </button>
                                        </div>
                                    </div>

                                    {/* Email Content */}
                                    <div className="flex-1 overflow-y-auto p-6">
                                        {/* Email Header */}
                                        <div className="flex items-start space-x-4 mb-6 pb-4 border-b border-gray-200">
                                            <img
                                                className="w-12 h-12 rounded-full"
                                                src="https://via.placeholder.com/48x48/4F46E5/FFFFFF?text=JS"
                                                alt={selectedEmail.sender}
                                            />
                                            <div className="flex-1">
                                                <h3 className="text-lg font-semibold text-gray-900">{selectedEmail.sender}</h3>
                                                <p className="text-sm text-gray-600">{selectedEmail.email}</p>
                                                <p className="text-sm text-gray-500">Today at {selectedEmail.time}</p>
                                            </div>
                                            <div>
                                                <h2 className="text-xl font-semibold text-gray-900">{selectedEmail.subject}</h2>
                                            </div>
                                        </div>

                                        {/* Email Body */}
                                        <div className="prose max-w-none">
                                            <p>Hi team,</p>
                                            <p>I wanted to share the latest updates on our Q1 project review. We've made significant progress on several fronts:</p>
                                            <ul>
                                                <li><strong>Development:</strong> 85% completion rate on core features</li>
                                                <li><strong>Testing:</strong> All critical bugs resolved, minor issues being addressed</li>
                                                <li><strong>Documentation:</strong> User guides and API docs updated</li>
                                            </ul>
                                            <p>We need to schedule a review meeting for next week. Please let me know your availability for:</p>
                                            <ul>
                                                <li>Tuesday, March 19th - 2:00 PM</li>
                                                <li>Wednesday, March 20th - 10:00 AM</li>
                                                <li>Thursday, March 21st - 3:00 PM</li>
                                            </ul>
                                            <p>Please come prepared with your project reports and any blockers you're facing.</p>
                                            <p>Best regards,<br />John</p>
                                        </div>

                                        {/* AI Insights */}
                                        <div className="mt-6 bg-gradient-to-r from-purple-600 to-blue-600 text-white p-6 rounded-lg">
                                            <div className="flex items-center space-x-2 mb-4">
                                                <i className="fas fa-robot text-lg"></i>
                                                <h4 className="text-lg font-semibold">AI Insights</h4>
                                            </div>
                                            <div className="space-y-3">
                                                <div className="flex items-center space-x-3">
                                                    <i className="fas fa-calendar w-4"></i>
                                                    <span className="text-sm">Meeting request detected - 3 time slots proposed</span>
                                                </div>
                                                <div className="flex items-center space-x-3">
                                                    <i className="fas fa-tasks w-4"></i>
                                                    <span className="text-sm">Action required: Prepare project reports</span>
                                                </div>
                                                <div className="flex items-center space-x-3">
                                                    <i className="fas fa-clock w-4"></i>
                                                    <span className="text-sm">Response expected within 2 days</span>
                                                </div>
                                            </div>
                                            <div className="flex space-x-2 mt-4">
                                                <button className="bg-white bg-opacity-20 text-white px-4 py-2 rounded-md hover:bg-opacity-30 flex items-center">
                                                    <i className="fas fa-calendar-plus mr-2"></i>
                                                    Add to Calendar
                                                </button>
                                                <button className="bg-white bg-opacity-20 text-white px-4 py-2 rounded-md hover:bg-opacity-30 flex items-center">
                                                    <i className="fas fa-reply mr-2"></i>
                                                    Generate Reply
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </>
                            ) : (
                                <div className="flex-1 flex items-center justify-center text-gray-500">
                                    <div className="text-center">
                                        <i className="fas fa-envelope text-4xl mb-4"></i>
                                        <p>Select an email to view its content</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}