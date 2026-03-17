import React, { useState } from 'react';

const SearchBar = ({ 
    placeholder = "Search emails...", 
    onSearch = null,
    className = ""
}) => {
    const [searchValue, setSearchValue] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (onSearch) {
            onSearch(searchValue);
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
        </form>
    );
};

export default SearchBar;