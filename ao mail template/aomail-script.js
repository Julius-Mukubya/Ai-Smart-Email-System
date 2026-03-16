// Aomail Demo JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the application
    initializeApp();
});

function initializeApp() {
    // Email list interactions
    initializeEmailList();
    
    // AI panel interactions
    initializeAIPanel();
    
    // Search functionality
    initializeSearch();
    
    // Category tabs
    initializeCategoryTabs();
    
    // Email actions
    initializeEmailActions();
    
    // Responsive behavior
    initializeResponsive();
}

// Email List Functionality
function initializeEmailList() {
    const emailItems = document.querySelectorAll('.email-item');
    const selectAllCheckbox = document.querySelector('.select-all');
    
    // Email item selection
    emailItems.forEach(item => {
        item.addEventListener('click', function(e) {
            if (e.target.type !== 'checkbox') {
                // Remove active class from all items
                emailItems.forEach(i => i.classList.remove('selected'));
                // Add active class to clicked item
                this.classList.add('selected');
                
                // Update email viewer content (simulate)
                updateEmailViewer(this);
            }
        });
        
        // Checkbox handling
        const checkbox = item.querySelector('input[type="checkbox"]');
        if (checkbox) {
            checkbox.addEventListener('change', function(e) {
                e.stopPropagation();
                updateSelectAllState();
            });
        }
    });
    
    // Select all functionality
    if (selectAllCheckbox) {
        selectAllCheckbox.addEventListener('change', function() {
            const checkboxes = document.querySelectorAll('.email-item input[type="checkbox"]');
            checkboxes.forEach(checkbox => {
                checkbox.checked = this.checked;
            });
        });
    }
}

function updateSelectAllState() {
    const checkboxes = document.querySelectorAll('.email-item input[type="checkbox"]');
    const selectAllCheckbox = document.querySelector('.select-all');
    const checkedCount = Array.from(checkboxes).filter(cb => cb.checked).length;
    
    if (selectAllCheckbox) {
        selectAllCheckbox.checked = checkedCount === checkboxes.length;
        selectAllCheckbox.indeterminate = checkedCount > 0 && checkedCount < checkboxes.length;
    }
}

function updateEmailViewer(emailItem) {
    // This would normally fetch email content from the server
    // For demo purposes, we'll just show a loading state briefly
    const emailViewer = document.querySelector('.email-viewer');
    emailViewer.classList.add('loading');
    
    setTimeout(() => {
        emailViewer.classList.remove('loading');
        // In a real app, this would update the email content
        console.log('Email viewer updated for:', emailItem.querySelector('.sender-name').textContent);
    }, 500);
}

// AI Panel Functionality
function initializeAIPanel() {
    const aiInput = document.querySelector('.ai-input input');
    const sendBtn = document.querySelector('.send-btn');
    const chatContainer = document.querySelector('.ai-chat');
    const panelToggle = document.querySelector('.panel-toggle');
    const aiPanel = document.querySelector('.ai-panel');
    
    // Send message functionality
    function sendMessage() {
        const message = aiInput.value.trim();
        if (message) {
            addUserMessage(message);
            aiInput.value = '';
            
            // Simulate AI response
            setTimeout(() => {
                addAIResponse(generateAIResponse(message));
            }, 1000);
        }
    }
    
    if (sendBtn) {
        sendBtn.addEventListener('click', sendMessage);
    }
    
    if (aiInput) {
        aiInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
    
    // Panel toggle
    if (panelToggle) {
        panelToggle.addEventListener('click', function() {
            aiPanel.classList.toggle('collapsed');
            const icon = this.querySelector('i');
            icon.classList.toggle('fa-chevron-right');
            icon.classList.toggle('fa-chevron-left');
        });
    }
    
    // Use suggestion button
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('use-suggestion-btn')) {
            const suggestion = e.target.previousElementSibling.textContent;
            // In a real app, this would populate the reply composer
            showNotification('Suggestion copied to reply composer', 'success');
        }
    });
}

function addUserMessage(message) {
    const chatContainer = document.querySelector('.ai-chat');
    const messageHTML = `
        <div class="chat-message user-message">
            <div class="message-content">
                <p>${message}</p>
            </div>
            <div class="message-avatar">
                <i class="fas fa-user"></i>
            </div>
        </div>
    `;
    chatContainer.insertAdjacentHTML('beforeend', messageHTML);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

function addAIResponse(response) {
    const chatContainer = document.querySelector('.ai-chat');
    const messageHTML = `
        <div class="chat-message ai-message">
            <div class="message-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="message-content">
                <p>${response}</p>
            </div>
        </div>
    `;
    chatContainer.insertAdjacentHTML('beforeend', messageHTML);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

function generateAIResponse(userMessage) {
    const responses = [
        "I can help you with that! Let me analyze your emails and provide suggestions.",
        "Based on your email patterns, I recommend prioritizing the urgent items first.",
        "I've found 3 similar emails that might help you craft a response.",
        "Would you like me to draft a professional reply for this email?",
        "I notice this email requires a meeting response. Shall I check your calendar?",
        "This appears to be a follow-up email. Here's the context from previous messages..."
    ];
    return responses[Math.floor(Math.random() * responses.length)];
}

// Search Functionality
function initializeSearch() {
    const searchInput = document.querySelector('.search-box input');
    const aiSearchBtn = document.querySelector('.ai-search-btn');
    
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const query = this.value.toLowerCase();
            filterEmails(query);
        });
    }
    
    if (aiSearchBtn) {
        aiSearchBtn.addEventListener('click', function() {
            const query = searchInput.value;
            if (query) {
                performAISearch(query);
            }
        });
    }
}

function filterEmails(query) {
    const emailItems = document.querySelectorAll('.email-item');
    
    emailItems.forEach(item => {
        const sender = item.querySelector('.sender-name').textContent.toLowerCase();
        const subject = item.querySelector('.email-subject').textContent.toLowerCase();
        const preview = item.querySelector('.email-preview').textContent.toLowerCase();
        
        const matches = sender.includes(query) || subject.includes(query) || preview.includes(query);
        item.style.display = matches ? 'flex' : 'none';
    });
}

function performAISearch(query) {
    showNotification('AI is searching your emails...', 'info');
    
    // Simulate AI search
    setTimeout(() => {
        showNotification(`Found 5 relevant emails for "${query}"`, 'success');
        // In a real app, this would update the email list with AI-powered results
    }, 2000);
}

// Category Tabs
function initializeCategoryTabs() {
    const categoryTabs = document.querySelectorAll('.category-tab');
    
    categoryTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            categoryTabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Filter emails by category (simulate)
            const category = this.querySelector('span').textContent;
            filterEmailsByCategory(category);
        });
    });
}

function filterEmailsByCategory(category) {
    console.log('Filtering emails by category:', category);
    // In a real app, this would filter the email list
    showNotification(`Showing ${category.toLowerCase()} emails`, 'info');
}

// Email Actions
function initializeEmailActions() {
    // Reply buttons
    document.addEventListener('click', function(e) {
        if (e.target.closest('.action-btn')) {
            const btn = e.target.closest('.action-btn');
            const action = btn.textContent.trim() || btn.title;
            handleEmailAction(action);
        }
    });
    
    // AI action buttons
    document.addEventListener('click', function(e) {
        if (e.target.closest('.ai-action-btn')) {
            const btn = e.target.closest('.ai-action-btn');
            const action = btn.textContent.trim();
            handleAIAction(action);
        }
    });
}

function handleEmailAction(action) {
    switch(action.toLowerCase()) {
        case 'reply':
            showNotification('Opening reply composer...', 'info');
            break;
        case 'reply all':
            showNotification('Opening reply all composer...', 'info');
            break;
        case 'forward':
            showNotification('Opening forward composer...', 'info');
            break;
        case 'ai reply':
            showNotification('AI is generating a reply...', 'info');
            setTimeout(() => {
                showNotification('AI reply generated! Review and send.', 'success');
            }, 2000);
            break;
        case 'archive':
            showNotification('Email archived', 'success');
            break;
        case 'delete':
            showNotification('Email deleted', 'success');
            break;
        default:
            console.log('Action:', action);
    }
}

function handleAIAction(action) {
    switch(action.toLowerCase()) {
        case 'add to calendar':
            showNotification('Adding meeting to calendar...', 'info');
            setTimeout(() => {
                showNotification('Meeting added to calendar', 'success');
            }, 1500);
            break;
        case 'generate reply':
            showNotification('Generating AI reply...', 'info');
            setTimeout(() => {
                showNotification('AI reply ready for review', 'success');
            }, 2000);
            break;
        default:
            console.log('AI Action:', action);
    }
}

// Responsive Behavior
function initializeResponsive() {
    // Handle window resize
    window.addEventListener('resize', function() {
        adjustLayoutForScreenSize();
    });
    
    // Initial adjustment
    adjustLayoutForScreenSize();
}

function adjustLayoutForScreenSize() {
    const width = window.innerWidth;
    const sidebar = document.querySelector('.sidebar');
    const aiPanel = document.querySelector('.ai-panel');
    
    if (width < 768) {
        // Mobile layout adjustments
        sidebar.classList.add('mobile');
        if (aiPanel) {
            aiPanel.style.display = 'none';
        }
    } else {
        sidebar.classList.remove('mobile');
        if (aiPanel && width >= 1024) {
            aiPanel.style.display = 'flex';
        }
    }
}

// Notification System
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Add styles if not already present
    if (!document.querySelector('#notification-styles')) {
        const styles = document.createElement('style');
        styles.id = 'notification-styles';
        styles.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                background: white;
                border-radius: 0.5rem;
                box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
                padding: 1rem;
                display: flex;
                align-items: center;
                justify-content: space-between;
                min-width: 300px;
                z-index: 1000;
                animation: slideIn 0.3s ease-out;
                border-left: 4px solid #4f46e5;
            }
            .notification-success { border-left-color: #10b981; }
            .notification-error { border-left-color: #ef4444; }
            .notification-warning { border-left-color: #f59e0b; }
            .notification-content {
                display: flex;
                align-items: center;
                gap: 0.5rem;
            }
            .notification-close {
                background: none;
                border: none;
                color: #6b7280;
                cursor: pointer;
                padding: 0.25rem;
            }
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(styles);
    }
    
    // Add to page
    document.body.appendChild(notification);
    
    // Close button functionality
    notification.querySelector('.notification-close').addEventListener('click', function() {
        notification.remove();
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

function getNotificationIcon(type) {
    switch(type) {
        case 'success': return 'check-circle';
        case 'error': return 'exclamation-circle';
        case 'warning': return 'exclamation-triangle';
        default: return 'info-circle';
    }
}

// Keyboard Shortcuts
document.addEventListener('keydown', function(e) {
    // Only handle shortcuts when not typing in an input
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
        return;
    }
    
    switch(e.key) {
        case 'c':
            // Compose new email
            showNotification('Opening compose window...', 'info');
            break;
        case 'r':
            // Reply to selected email
            showNotification('Opening reply...', 'info');
            break;
        case 'a':
            // Archive selected email
            showNotification('Email archived', 'success');
            break;
        case 'd':
            // Delete selected email
            showNotification('Email deleted', 'success');
            break;
        case '/':
            // Focus search
            e.preventDefault();
            document.querySelector('.search-box input').focus();
            break;
    }
});

// Initialize tooltips for keyboard shortcuts
function initializeTooltips() {
    const tooltips = [
        { selector: '.compose-btn', text: 'Compose (C)' },
        { selector: '.action-btn[title="Archive"]', text: 'Archive (A)' },
        { selector: '.action-btn[title="Delete"]', text: 'Delete (D)' },
        { selector: '.search-box input', text: 'Search (/)' }
    ];
    
    tooltips.forEach(({ selector, text }) => {
        const element = document.querySelector(selector);
        if (element) {
            element.title = text;
        }
    });
}

// Call initialize tooltips
initializeTooltips();