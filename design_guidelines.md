# Work Task & Reminder App - Design Guidelines

## Architecture Decisions

### Authentication
**No Authentication Required** - This is a single-user productivity app with local data storage.

**Profile/Settings Requirements:**
- Include a Profile/Settings tab with:
  - User avatar selector (generate 3 preset professional avatars: minimalist geometric person icon, abstract initial badge, simple line-art profile)
  - Display name field for personalization
  - App preferences: theme toggle (light/dark), notification settings, default reminder time
  - Data management: export tasks, clear completed tasks

### Navigation Architecture

**Root Navigation: Tab Bar (3 tabs) + Floating Action Button**
- **Tab 1 - Today:** Shows tasks due today with quick access
- **Tab 2 - Upcoming:** Shows all future tasks organized by date
- **Tab 3 - Profile:** User settings and preferences

**Floating Action Button:** Positioned in bottom-right corner for "Create Task" action (primary interaction)

**Modal Screens:**
- Create/Edit Task (presented as modal over current context)
- Task Detail View (can be modal or pushed onto stack)

## Screen Specifications

### 1. Today Tasks Screen
**Purpose:** View and manage tasks due today

**Layout:**
- **Header:** Transparent, large title "Today"
  - Right button: Filter icon (all/active/completed toggle)
- **Main Content:** ScrollView
  - Top inset: headerHeight + Spacing.xl
  - Bottom inset: tabBarHeight + Spacing.xl + 80 (FAB clearance)
  - Empty state: "No tasks for today" with encouraging message
  - Task cards: Grouped by time (Morning, Afternoon, Evening, Overdue)
- **Components:**
  - Task cards with checkbox, title, time, priority indicator
  - Swipe actions: Complete (left), Delete (right)
  - Pull-to-refresh

### 2. Upcoming Tasks Screen
**Purpose:** View all future tasks organized chronologically

**Layout:**
- **Header:** Transparent, large title "Upcoming"
  - Right button: View toggle (list/calendar icon)
- **Main Content:** SectionList
  - Top inset: headerHeight + Spacing.xl
  - Bottom inset: tabBarHeight + Spacing.xl + 80
  - Sections grouped by date (Tomorrow, This Week, Next Week, Later)
  - Expandable "Completed" section at bottom
- **Components:**
  - Section headers with date and task count
  - Task cards (same as Today screen)
  - Empty state for future dates

### 3. Create/Edit Task Screen (Modal)
**Purpose:** Add new task or edit existing

**Layout:**
- **Header:** Default navigation header with background
  - Left: "Cancel" text button
  - Title: "New Task" or "Edit Task"
  - Right: "Save" text button (primary color, disabled when invalid)
- **Main Content:** ScrollView with keyboard-aware form
  - Top inset: Spacing.xl
  - Bottom inset: insets.bottom + Spacing.xl
- **Form Fields:**
  - Task title (text input, required)
  - Description (multiline text input, optional)
  - Due date picker (calendar sheet)
  - Due time picker (time sheet)
  - Reminder (toggle + time offset options: At time, 15min before, 1hr before, 1day before)
  - Priority selector (None, Low, Medium, High - visual badges)
  - Form validation before save

### 4. Profile/Settings Screen
**Purpose:** User personalization and app configuration

**Layout:**
- **Header:** Transparent, large title "Profile"
- **Main Content:** ScrollView with grouped sections
  - Top inset: headerHeight + Spacing.xl
  - Bottom inset: tabBarHeight + Spacing.xl
- **Sections:**
  - Profile card: Avatar, display name (tappable to edit)
  - Notifications: Toggle for reminders, default reminder time
  - Appearance: Theme selector (light/dark/system)
  - Data: Export tasks, Clear completed (confirmation required)
  - About: Version number, rate app, privacy policy

### 5. Task Detail Screen (Optional Modal)
**Purpose:** View full task information and quick actions

**Layout:**
- **Header:** Default with background
  - Left: "Close" text button
  - Right: "Edit" icon button
- **Content:** ScrollView
  - Task title (large, bold)
  - Status badge, priority indicator
  - Due date/time with icon
  - Full description
  - Created date, last modified
  - Action buttons: Mark Complete, Delete Task

## Design System

### Color Palette
**Primary:** Deep Blue (#2563EB) - for CTAs, active states, important actions
**Success:** Green (#10B981) - completed tasks, success states
**Warning:** Amber (#F59E0B) - tasks due soon, medium priority
**Error:** Red (#EF4444) - overdue tasks, high priority, delete actions
**Neutral:**
- Background: #FFFFFF (light), #1F2937 (dark)
- Surface: #F9FAFB (light), #111827 (dark)
- Border: #E5E7EB (light), #374151 (dark)
- Text Primary: #111827 (light), #F9FAFB (dark)
- Text Secondary: #6B7280 (light), #9CA3AF (dark)

### Typography
- **Large Title:** SF Pro Display, 34pt, Bold
- **Title:** SF Pro Display, 20pt, Semibold
- **Headline:** SF Pro Text, 17pt, Semibold
- **Body:** SF Pro Text, 17pt, Regular
- **Caption:** SF Pro Text, 13pt, Regular
- **Button:** SF Pro Text, 17pt, Semibold

### Spacing Scale
- xs: 4, sm: 8, md: 12, lg: 16, xl: 24, 2xl: 32

### Component Specifications

**Task Card:**
- Background: Surface color
- Border radius: 12
- Padding: 16
- Border: 1px solid Border color
- Active state: Subtle scale down (0.98) on press
- Completed state: 50% opacity, strikethrough text

**Floating Action Button:**
- Size: 56x56 circle
- Position: bottom: tabBarHeight + 24, right: 24
- Background: Primary color
- Icon: Plus (Feather), white, 24pt
- Shadow: shadowOffset {width: 0, height: 2}, shadowOpacity: 0.10, shadowRadius: 2
- Press feedback: Scale down to 0.95

**Checkbox (Task Completion):**
- Size: 24x24 circle
- Unchecked: Border only (2px, Border color)
- Checked: Filled Success color with checkmark icon
- Tap area: 44x44 minimum

**Priority Indicator:**
- Small colored dot (8x8 circle) or pill badge
- High: Error color, Medium: Warning color, Low: Border color

### Interaction Design
- All tappable elements have 44pt minimum tap target
- Swipe-to-action on task cards: 60% swipe threshold for action
- Form inputs have clear focus states with Primary color outline
- Loading states use subtle spinner, no blocking overlays
- Haptic feedback on task completion and deletion

### Accessibility
- Support Dynamic Type (text scaling)
- VoiceOver labels for all interactive elements
- Minimum contrast ratio 4.5:1 for text
- Color is not the only indicator for priority/status (use icons/text)
- Swipe actions also accessible via long-press menu

### Critical Assets
Generate 3 professional avatar presets:
1. **Geometric Profile:** Circular badge with abstract person silhouette in gradient (blue to teal)
2. **Initial Badge:** Circular badge with user's initials, solid Primary color background
3. **Line Art:** Minimalist line-drawing profile icon, monochrome

Empty state illustrations not required—use system icons with descriptive text.