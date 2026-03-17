import { Head } from '@inertiajs/react';
import Button from '../Components/UI/Button';

export default function AppLayout({ children, title }) {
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
                            <Button 
                                icon="fas fa-inbox" 
                                text="Inbox" 
                                variant="ghost"
                                className="w-full justify-start"
                                onClick={() => console.log('Inbox clicked')}
                            />
                            <Button 
                                icon="fas fa-paper-plane" 
                                text="Sent" 
                                variant="ghost"
                                className="w-full justify-start"
                                onClick={() => console.log('Sent clicked')}
                            />
                            <Button 
                                icon="fas fa-file-alt" 
                                text="Drafts" 
                                variant="ghost"
                                className="w-full justify-start"
                                onClick={() => console.log('Drafts clicked')}
                            />
                            <Button 
                                icon="fas fa-archive" 
                                text="Archive" 
                                variant="ghost"
                                className="w-full justify-start"
                                onClick={() => console.log('Archive clicked')}
                            />
                            <Button 
                                icon="fas fa-trash" 
                                text="Trash" 
                                variant="ghost"
                                className="w-full justify-start"
                                onClick={() => console.log('Trash clicked')}
                            />
                            <Button 
                                icon="fas fa-star" 
                                text="Starred" 
                                variant="ghost"
                                className="w-full justify-start"
                                onClick={() => console.log('Starred clicked')}
                            />
                        </div>
                        
                        {/* Divider */}
                        <div className="border-t border-gray-200 my-4"></div>
                        
                        {/* AI & Tools Section */}
                        <div className="space-y-1">
                            <Button 
                                icon="fas fa-robot" 
                                text="AI Assistant" 
                                variant="ghost"
                                className="w-full justify-start"
                                onClick={() => console.log('AI Assistant clicked')}
                            />
                            <Button 
                                icon="fas fa-chart-bar" 
                                text="Analytics" 
                                variant="ghost"
                                className="w-full justify-start"
                                onClick={() => console.log('Analytics clicked')}
                            />
                            <Button 
                                icon="fas fa-users" 
                                text="Bulk Messaging" 
                                variant="ghost"
                                className="w-full justify-start"
                                onClick={() => console.log('Bulk Messaging clicked')}
                            />
                            <Button 
                                icon="fas fa-tags" 
                                text="Email Categories" 
                                variant="ghost"
                                className="w-full justify-start"
                                onClick={() => console.log('Email Categories clicked')}
                            />
                            <Button 
                                icon="fas fa-cog" 
                                text="Settings" 
                                variant="ghost"
                                className="w-full justify-start"
                                onClick={() => console.log('Settings clicked')}
                            />
                        </div>
                    </nav>
                </div>

                {/* Main Content Area */}
                <div className="flex-1 flex flex-col">
                    {/* Header */}
                    <div className="h-16 bg-white border-b border-gray-200 flex items-center justify-center">
                        <div className="text-gray-600 font-medium">header</div>
                    </div>

                    {/* Categories */}
                    <div className="h-12 bg-white border-b border-gray-200 flex items-center justify-center">
                        <div className="text-gray-600 font-medium">categories</div>
                    </div>

                    {/* Email Content Area */}
                    <div className="flex-1 flex">
                        {/* Email List Section */}
                        <div className="w-96 bg-white border-r border-gray-200 flex flex-col">
                            {/* Email List Header */}
                            <div className="h-12 border-b border-gray-200 flex items-center justify-center">
                                <div className="text-gray-600 font-medium">email list header</div>
                            </div>
                            {/* Email List Content */}
                            <div className="flex-1"></div>
                        </div>

                        {/* Email Viewer Section */}
                        <div className="flex-1 bg-white flex flex-col">
                            {/* Email View Header */}
                            <div className="h-12 border-b border-gray-200 flex items-center justify-center">
                                <div className="text-gray-600 font-medium">email view header</div>
                            </div>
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