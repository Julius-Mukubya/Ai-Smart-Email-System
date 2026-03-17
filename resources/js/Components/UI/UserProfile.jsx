import React, { useState } from 'react';

const UserProfile = ({ 
    user = { name: 'John Doe', email: 'john@example.com', avatar: null },
    onProfileClick = null,
    onSettingsClick = null,
    onLogoutClick = null
}) => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleDropdown = () => {
        setIsOpen(!isOpen);
    };

    const getInitials = (name) => {
        return name
            .split(' ')
            .map(word => word.charAt(0))
            .join('')
            .toUpperCase()
            .slice(0, 2);
    };

    const handleMenuClick = (action) => {
        setIsOpen(false);
        if (action) action();
    };

    return (
        <div className="relative">
            <button
                onClick={toggleDropdown}
                className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
                <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white text-sm font-medium">
                    {user.avatar ? (
                        <img 
                            src={user.avatar} 
                            alt={user.name}
                            className="w-8 h-8 rounded-full object-cover"
                        />
                    ) : (
                        getInitials(user.name)
                    )}
                </div>
                <div className="hidden md:block text-left">
                    <p className="text-sm font-medium text-gray-900">{user.name}</p>
                    <p className="text-xs text-gray-500">{user.email}</p>
                </div>
                <i className="fas fa-chevron-down text-xs text-gray-400"></i>
            </button>

            {isOpen && (
                <>
                    {/* Backdrop */}
                    <div 
                        className="fixed inset-0 z-10" 
                        onClick={() => setIsOpen(false)}
                    ></div>
                    
                    {/* Dropdown */}
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 z-20">
                        <div className="p-4 border-b border-gray-200">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white text-sm font-medium">
                                    {user.avatar ? (
                                        <img 
                                            src={user.avatar} 
                                            alt={user.name}
                                            className="w-10 h-10 rounded-full object-cover"
                                        />
                                    ) : (
                                        getInitials(user.name)
                                    )}
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-900">{user.name}</p>
                                    <p className="text-xs text-gray-500">{user.email}</p>
                                </div>
                            </div>
                        </div>
                        
                        <div className="py-2">
                            <button
                                onClick={() => handleMenuClick(onProfileClick)}
                                className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-3"
                            >
                                <i className="fas fa-user w-4"></i>
                                View Profile
                            </button>
                            <button
                                onClick={() => handleMenuClick(onSettingsClick)}
                                className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-3"
                            >
                                <i className="fas fa-cog w-4"></i>
                                Settings
                            </button>
                            <div className="border-t border-gray-100 my-2"></div>
                            <button
                                onClick={() => handleMenuClick(onLogoutClick)}
                                className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-3"
                            >
                                <i className="fas fa-sign-out-alt w-4"></i>
                                Sign Out
                            </button>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default UserProfile;