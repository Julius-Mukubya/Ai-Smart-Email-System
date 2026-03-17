import React, { useState } from 'react';

const SearchBar = ({ 
    placeholder = "Search emails...", 
    onSearch = null,
    onAISearch = null,
    className = ""
}) => {
    const [searchValue, setSearchValue] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (onSearch) {
            onSearch(searchValue);
        }
    };

    const handleAISearch = () => {
        if (onAISearch) {
            onAISearch(searchValue);
        }
    };

    return (
        <form onSubmit={handleSubmit} className={`relative flex items-center ${className}`}>
            <div className="relative flex-1">
                <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                <input
                    type="text"
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                    placeholder={placeholder}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-colors"
                />
            </div>
            
            {onAISearch && (
                <button
                    type="button"
                    onClick={handleAISearch}
                    className="ml-2 px-3 py-2 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-lg hover:from-purple-600 hover:to-indigo-700 transition-all duration-200 flex items-center gap-2"
                    title="AI Search"
                >
                    <i className="fas fa-magic-wand-sparkles text-sm"></i>
                    <span className="text-sm font-medium">AI</span>
                </button>
            )}
        </form>
    );
};

export default SearchBar;