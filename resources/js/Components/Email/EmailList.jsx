import React, { useState } from 'react';
import EmailItem from './EmailItem';

const EmailList = ({ 
    emails = [],
    selectedEmails = [],
    onEmailSelect = null,
    onEmailClick = null,
    activeEmailId = null,
    className = ""
}) => {
    const emailsToShow = emails;

    const handleEmailSelect = (email, isSelected) => {
        if (onEmailSelect) {
            onEmailSelect(email, isSelected);
        }
    };

    const handleEmailClick = (email) => {
        if (onEmailClick) {
            onEmailClick(email);
        }
    };

    return (
        <div className={`flex flex-col ${className}`}>
            {emailsToShow.map((email) => (
                <EmailItem
                    key={email.id}
                    email={email}
                    isSelected={selectedEmails.includes(email.id)}
                    isActive={activeEmailId === email.id}
                    onClick={handleEmailClick}
                    onSelect={handleEmailSelect}
                />
            ))}
            
            {emailsToShow.length === 0 && (
                <div className="flex flex-col items-center justify-center py-12 text-gray-500">
                    <i className="fas fa-inbox text-4xl mb-4"></i>
                    <p className="text-lg font-medium">No emails found</p>
                    <p className="text-sm">Your inbox is empty or no emails match the current filter.</p>
                </div>
            )}
        </div>
    );
};

export default EmailList;