# Aomail React Component Architecture

## Overview

This document outlines the complete React component structure for the Aomail application, based on the existing HTML templates. The architecture follows a modular approach with reusable components, dedicated pages, and shared UI elements.

## Project Structure

```
resources/js/
├── Components/           # Reusable UI components
│   ├── Layout/          # Layout-related components
│   ├── Email/           # Email-specific components
│   ├── AI/              # AI-related components
│   ├── Forms/           # Form components
│   ├── Charts/          # Analytics and chart components
│   └── UI/              # Basic UI elements
├── Pages/               # Main application pages
├── Layouts/             # Application layouts
├── Hooks/               # Custom React hooks
├── Utils/               # Utility functions
└── Stores/              # State management (Zustand/Context)
```

## 1. Layout Components

### 1.1 AppLayout.jsx
**Purpose**: Main application wrapper with navigation and header
**Props**:
- `children` (ReactNode): Page content
- `title` (string): Page title for SEO

**Features**:
- Top navigation bar with logo and user menu
- Responsive design
- Notification bell with badge
- User avatar dropdown

### 1.2 Sidebar.jsx
**Purpose**: Main navigation sidebar
**Props**:
- `activeItem` (string): Currently active navigation item
- `onNavigate` (function): Navigation handler

**Features**:
- Collapsible navigation menu
- Active state management
- Badge counts for inbox items
- Compose button

### 1.3 TopBar.jsx
**Purpose**: Page header with search and actions
**Props**:
- `title` (string): Page title
- `subtitle` (string): Page description
- `actions` (array): Action buttons
- `showSearch` (boolean): Show/hide search bar

**Features**:
- Global search functionality
- AI-powered search button
- Page-specific action buttons
- User profile section

## 2. Email Components

### 2.1 EmailList.jsx
**Purpose**: Display list of emails with selection
**Props**:
- `emails` (array): Email data array
- `selectedEmails` (array): Selected email IDs
- `onEmailSelect` (function): Email selection handler
- `onEmailClick` (function): Email click handler

**Features**:
- Virtual scrolling for performance
- Bulk selection with checkboxes
- Email preview with AI summaries
- Label and category display
- Unread/read states

### 2.2 EmailItem.jsx
**Purpose**: Individual email list item
**Props**:
- `email` (object): Email data
- `isSelected` (boolean): Selection state
- `isActive` (boolean): Active/focused state
- `onClick` (function): Click handler
- `onSelect` (function): Selection handler

**Features**:
- Sender information display
- Subject and preview text
- Time stamps and labels
- AI summary badge
- Hover and selection states

### 2.3 EmailViewer.jsx
**Purpose**: Full email content display
**Props**:
- `email` (object): Email data
- `onReply` (function): Reply handler
- `onForward` (function): Forward handler
- `onArchive` (function): Archive handler

**Features**:
- Rich email content rendering
- Action buttons (Reply, Forward, etc.)
- AI insights panel
- Attachment handling
- Print and export options

### 2.4 EmailComposer.jsx
**Purpose**: Email composition interface
**Props**:
- `initialData` (object): Pre-filled data
- `onSend` (function): Send handler
- `onSave` (function): Save draft handler
- `mode` ('compose'|'reply'|'forward'): Composition mode

**Features**:
- Rich text editor with formatting
- Recipient management (To, CC, BCC)
- Attachment handling
- AI writing assistance
- Auto-save functionality
- Template insertion

## 3. AI Components

### 3.1 AIPanel.jsx
**Purpose**: Collapsible AI assistant panel
**Props**:
- `isOpen` (boolean): Panel visibility
- `onToggle` (function): Toggle handler
- `context` (object): Current email context

**Features**:
- Chat interface with AI
- Contextual suggestions
- Quick action buttons
- Conversation history
- Typing indicators

### 3.2 AIChatMessage.jsx
**Purpose**: Individual chat message component
**Props**:
- `message` (object): Message data
- `type` ('user'|'ai'): Message type
- `timestamp` (string): Message time

**Features**:
- Message bubbles with avatars
- Timestamp display
- Action buttons for AI responses
- Copy and share functionality

### 3.3 AIInsights.jsx
**Purpose**: AI-generated email insights
**Props**:
- `insights` (array): Insight data
- `email` (object): Email context

**Features**:
- Action item detection
- Meeting request identification
- Priority assessment
- Quick action buttons
- Expandable details

### 3.4 AIAgentCard.jsx
**Purpose**: Custom AI agent display
**Props**:
- `agent` (object): Agent configuration
- `isActive` (boolean): Agent status
- `onConfigure` (function): Configuration handler

**Features**:
- Agent avatar and info
- Performance statistics
- Configuration options
- Enable/disable toggle

## 4. Form Components

### 4.1 SearchBox.jsx
**Purpose**: Enhanced search input with AI
**Props**:
- `placeholder` (string): Input placeholder
- `onSearch` (function): Search handler
- `onAISearch` (function): AI search handler
- `value` (string): Current search value

**Features**:
- Auto-complete suggestions
- Search history
- AI-powered search button
- Keyboard shortcuts

### 4.2 CategoryTabs.jsx
**Purpose**: Email category filter tabs
**Props**:
- `categories` (array): Category data
- `activeCategory` (string): Current category
- `onCategoryChange` (function): Category change handler

**Features**:
- Tab navigation with counts
- Active state styling
- Badge indicators
- Responsive design

### 4.3 PlaceholderToolbar.jsx
**Purpose**: Bulk messaging placeholder insertion
**Props**:
- `onInsert` (function): Placeholder insert handler
- `availablePlaceholders` (array): Available placeholders

**Features**:
- Placeholder buttons
- Tooltip descriptions
- Custom placeholder support
- Keyboard shortcuts

### 4.4 RecipientSelector.jsx
**Purpose**: Multi-recipient selection interface
**Props**:
- `contacts` (array): Contact list
- `selectedContacts` (array): Selected contacts
- `onSelectionChange` (function): Selection handler

**Features**:
- Contact list with search
- Bulk selection options
- Contact group management
- Import/export functionality

## 5. Chart Components

### 5.1 EmailVolumeChart.jsx
**Purpose**: Email volume analytics chart
**Props**:
- `data` (array): Chart data
- `timeRange` (string): Time period
- `onTimeRangeChange` (function): Period change handler

**Features**:
- Line chart with Chart.js
- Interactive tooltips
- Time range selector
- Export functionality

### 5.2 CategoryPieChart.jsx
**Purpose**: Email category distribution
**Props**:
- `data` (array): Category data
- `colors` (object): Color scheme

**Features**:
- Doughnut chart display
- Legend with percentages
- Interactive segments
- Responsive sizing

### 5.3 PerformanceMetrics.jsx
**Purpose**: AI performance metrics display
**Props**:
- `metrics` (object): Performance data
- `showDetails` (boolean): Detail visibility

**Features**:
- Progress bars and gauges
- Trend indicators
- Comparative metrics
- Drill-down capability

## 6. UI Components

### 6.1 Button.jsx
**Purpose**: Reusable button component
**Props**:
- `variant` ('primary'|'secondary'|'ai'|'danger'): Button style
- `size` ('sm'|'md'|'lg'): Button size
- `icon` (string): FontAwesome icon class
- `loading` (boolean): Loading state
- `disabled` (boolean): Disabled state

**Variants**:
- Primary: Main action buttons
- Secondary: Secondary actions
- AI: AI-powered features
- Danger: Destructive actions

### 6.2 Modal.jsx
**Purpose**: Reusable modal dialog
**Props**:
- `isOpen` (boolean): Modal visibility
- `onClose` (function): Close handler
- `title` (string): Modal title
- `size` ('sm'|'md'|'lg'|'xl'): Modal size

**Features**:
- Backdrop click to close
- ESC key handling
- Focus management
- Animation transitions

### 6.3 Notification.jsx
**Purpose**: Toast notification system
**Props**:
- `type` ('success'|'error'|'warning'|'info'): Notification type
- `message` (string): Notification text
- `duration` (number): Auto-dismiss time

**Features**:
- Auto-dismiss functionality
- Multiple notification stacking
- Action buttons
- Persistent notifications

### 6.4 LoadingSpinner.jsx
**Purpose**: Loading state indicator
**Props**:
- `size` ('sm'|'md'|'lg'): Spinner size
- `color` (string): Spinner color
- `overlay` (boolean): Full-screen overlay

**Features**:
- Multiple size variants
- Customizable colors
- Overlay mode for full-page loading

### 6.5 Badge.jsx
**Purpose**: Status and count indicators
**Props**:
- `variant` ('default'|'success'|'warning'|'error'): Badge style
- `count` (number): Numeric value
- `max` (number): Maximum display value

**Features**:
- Numeric badges with overflow (99+)
- Status indicators
- Color variants
- Pulse animation for updates

### 6.6 Avatar.jsx
**Purpose**: User avatar display
**Props**:
- `src` (string): Image URL
- `name` (string): User name for fallback
- `size` ('sm'|'md'|'lg'): Avatar size
- `status` ('online'|'offline'|'away'): Status indicator

**Features**:
- Image with fallback initials
- Status indicator dots
- Multiple sizes
- Hover effects

### 6.7 Dropdown.jsx
**Purpose**: Dropdown menu component
**Props**:
- `trigger` (ReactNode): Dropdown trigger element
- `items` (array): Menu items
- `placement` ('bottom'|'top'|'left'|'right'): Menu position

**Features**:
- Click outside to close
- Keyboard navigation
- Nested menus
- Custom trigger elements

### 6.8 Tooltip.jsx
**Purpose**: Hover tooltip component
**Props**:
- `content` (string|ReactNode): Tooltip content
- `placement` ('top'|'bottom'|'left'|'right'): Tooltip position
- `delay` (number): Show delay

**Features**:
- Hover and focus triggers
- Multiple placements
- Rich content support
- Accessibility compliant

## 7. Pages

### 7.1 Dashboard.jsx
**Purpose**: Main inbox interface
**Components Used**:
- Sidebar, EmailList, EmailViewer, AIPanel
- CategoryTabs, SearchBox, TopBar

**Features**:
- Email list with categories
- Email content viewer
- AI assistant integration
- Search and filtering

### 7.2 AIAssistant.jsx
**Purpose**: Dedicated AI assistant page
**Components Used**:
- AIChatMessage, AIAgentCard, AIInsights
- Button, Modal, LoadingSpinner

**Features**:
- Full-screen chat interface
- AI agent management
- Conversation history
- Quick actions

### 7.3 Analytics.jsx
**Purpose**: Email analytics dashboard
**Components Used**:
- EmailVolumeChart, CategoryPieChart, PerformanceMetrics
- CategoryTabs, Button, Dropdown

**Features**:
- Multiple chart types
- Time range selection
- Performance metrics
- Export functionality

### 7.4 BulkMessaging.jsx
**Purpose**: Bulk email composition
**Components Used**:
- EmailComposer, RecipientSelector, PlaceholderToolbar
- Modal, Button, LoadingSpinner

**Features**:
- Placeholder-based composition
- Recipient management
- Preview functionality
- Bulk sending

### 7.5 Compose.jsx
**Purpose**: Single email composition
**Components Used**:
- EmailComposer, AIPanel, Button
- Modal, Notification, LoadingSpinner

**Features**:
- Rich text editing
- AI writing assistance
- Attachment handling
- Draft management

### 7.6 Labels.jsx
**Purpose**: Label management interface
**Components Used**:
- Badge, Button, Modal, SearchBox
- LoadingSpinner, Notification

**Features**:
- Label creation and editing
- Usage statistics
- Color customization
- Bulk operations

### 7.7 Rules.jsx
**Purpose**: Email automation rules
**Components Used**:
- Button, Modal, Dropdown, Badge
- LoadingSpinner, Notification

**Features**:
- Rule creation wizard
- Template library
- Performance tracking
- Enable/disable toggles

### 7.8 Search.jsx
**Purpose**: Advanced email search
**Components Used**:
- SearchBox, EmailList, CategoryTabs
- Button, Dropdown, Badge

**Features**:
- Advanced search filters
- Natural language queries
- Search history
- Saved searches

### 7.9 Settings.jsx
**Purpose**: Application settings
**Components Used**:
- Button, Modal, Dropdown, Toggle
- Notification, LoadingSpinner

**Features**:
- User preferences
- AI configuration
- Account settings
- Privacy controls

## 8. Custom Hooks

### 8.1 useEmailData.js
**Purpose**: Email data management
**Returns**:
- `emails` (array): Email list
- `loading` (boolean): Loading state
- `error` (string): Error message
- `refetch` (function): Refresh data

### 8.2 useAIChat.js
**Purpose**: AI chat functionality
**Returns**:
- `messages` (array): Chat messages
- `sendMessage` (function): Send message
- `isTyping` (boolean): AI typing state
- `clearChat` (function): Clear conversation

### 8.3 useNotifications.js
**Purpose**: Notification management
**Returns**:
- `notifications` (array): Active notifications
- `addNotification` (function): Add notification
- `removeNotification` (function): Remove notification
- `clearAll` (function): Clear all notifications

### 8.4 useBulkActions.js
**Purpose**: Bulk email operations
**Returns**:
- `selectedEmails` (array): Selected email IDs
- `selectEmail` (function): Select single email
- `selectAll` (function): Select all emails
- `clearSelection` (function): Clear selection
- `bulkArchive` (function): Archive selected
- `bulkDelete` (function): Delete selected

## 9. State Management

### 9.1 Email Store
**Purpose**: Global email state management
**State**:
- `emails` (array): All emails
- `selectedEmails` (array): Selected email IDs
- `currentEmail` (object): Currently viewed email
- `categories` (object): Email categories with counts

**Actions**:
- `fetchEmails()`: Load emails
- `selectEmail(id)`: Select email
- `archiveEmails(ids)`: Archive emails
- `deleteEmails(ids)`: Delete emails

### 9.2 AI Store
**Purpose**: AI-related state management
**State**:
- `chatMessages` (array): Chat history
- `aiAgents` (array): Available AI agents
- `insights` (object): Current email insights
- `isProcessing` (boolean): AI processing state

**Actions**:
- `sendMessage(message)`: Send chat message
- `generateInsights(email)`: Generate email insights
- `configureAgent(agent)`: Configure AI agent

### 9.3 UI Store
**Purpose**: UI state management
**State**:
- `sidebarCollapsed` (boolean): Sidebar state
- `activeModal` (string): Current modal
- `notifications` (array): Active notifications
- `theme` (string): Current theme

**Actions**:
- `toggleSidebar()`: Toggle sidebar
- `openModal(modal)`: Open modal
- `addNotification(notification)`: Add notification

## 10. Utility Functions

### 10.1 emailUtils.js
- `formatEmailDate(date)`: Format email timestamps
- `extractEmailDomain(email)`: Get domain from email
- `generateEmailPreview(content)`: Create email preview
- `validateEmailAddress(email)`: Email validation

### 10.2 aiUtils.js
- `replacePlaceholders(text, data)`: Replace template placeholders
- `generateAISummary(email)`: Create AI summary
- `detectActionItems(content)`: Find action items
- `suggestReplyTone(email)`: Suggest reply tone

### 10.3 chartUtils.js
- `formatChartData(data)`: Format data for charts
- `generateColorPalette(count)`: Create color schemes
- `exportChartData(chart)`: Export chart data
- `calculateTrends(data)`: Calculate trend indicators

## 11. Implementation Priority

### Phase 1: Core Components
1. AppLayout, Sidebar, TopBar
2. Button, Modal, Notification
3. EmailList, EmailItem, EmailViewer
4. Dashboard page

### Phase 2: Email Features
1. EmailComposer, SearchBox
2. CategoryTabs, Badge, Avatar
3. Compose, Search pages
4. Email state management

### Phase 3: AI Integration
1. AIPanel, AIChatMessage, AIInsights
2. AIAssistant page
3. AI state management
4. AI utility functions

### Phase 4: Advanced Features
1. BulkMessaging, Analytics pages
2. Chart components
3. Labels, Rules, Settings pages
4. Advanced hooks and utilities

## 12. Styling Guidelines

### 12.1 Tailwind CSS Classes
- Use consistent spacing scale (4, 8, 12, 16, 24, 32)
- Maintain color consistency with design system
- Implement responsive design with mobile-first approach
- Use semantic color names (primary, secondary, success, error)

### 12.2 Component Styling
- Each component should be self-contained
- Use CSS modules or styled-components for complex styling
- Maintain consistent hover and focus states
- Implement smooth transitions for better UX

### 12.3 Responsive Design
- Mobile: Single column layout, collapsed sidebar
- Tablet: Adapted layout with stacked components
- Desktop: Full multi-column layout with all features

This architecture provides a solid foundation for building the Aomail React application with maintainable, reusable components and clear separation of concerns.