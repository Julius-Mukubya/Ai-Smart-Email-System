import { Head } from '@inertiajs/react';

export default function AppLayout({ children, title }) {
    return (
        <div className="min-h-screen bg-gray-50">
            <Head title={title} />
            
            {/* Navigation */}
            <nav className="bg-white shadow-sm border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center">
                            <div className="flex-shrink-0 flex items-center">
                                <i className="fas fa-envelope-open-text text-2xl text-indigo-600 mr-2"></i>
                                <span className="text-xl font-bold text-gray-900">Aomail</span>
                            </div>
                        </div>
                        
                        <div className="flex items-center space-x-4">
                            <button className="relative p-2 text-gray-400 hover:text-gray-500">
                                <i className="fas fa-bell"></i>
                                <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-400 ring-2 ring-white"></span>
                            </button>
                            
                            <div className="flex items-center space-x-2">
                                <img 
                                    className="h-8 w-8 rounded-full" 
                                    src="https://via.placeholder.com/32x32/4F46E5/FFFFFF?text=U" 
                                    alt="User" 
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main>
                {children}
            </main>
        </div>
    );
}