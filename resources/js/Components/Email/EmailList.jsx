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
    // Sample email data
    const sampleEmails = [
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
    ];

    const emailsToShow = emails.length > 0 ? emails : sampleEmails;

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