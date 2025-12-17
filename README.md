# Task Manager Application

A modern, feature-rich task management application built with React, Redux Toolkit, and Material-UI. This application allows users to create, manage, organize, and track tasks with advanced features like drag-and-drop reordering, undo/redo functionality, and persistent storage.

## Features

- ✅ **Create, Read, Update, Delete Tasks** - Full CRUD operations with real-time updates
- 🎯 **Task Priority Levels** - Organize tasks by High, Medium, and Low priority
- 📂 **Categorization** - Assign multiple categories to tasks for better organization
- 🔍 **Search & Filter** - Find tasks quickly with search functionality and status filters
- 📊 **Statistics Dashboard** - Visual insights with charts showing task completion rates
- 🔄 **Drag & Drop Reordering** - Intuitive task reordering using drag-and-drop (powered by dnd-kit)
- ↩️ **Undo/Redo Support** - Full history management for all task operations
- 💾 **Persistent Storage** - Tasks automatically saved to browser's localStorage
- 📥 **Import/Export** - Import and export tasks as JSON files
- 🌓 **Responsive Design** - Mobile-friendly interface with adaptive layouts
- 🎨 **Material-UI Theme** - Professional and polished user interface

## Tech Stack

### Core Framework

- **React 19** - UI library with modern hooks and features
- **Vite 7** - Lightning-fast build tool and dev server
- **Redux Toolkit** - State management and predictable application state

### UI & Styling

- **Material-UI (MUI)** - Comprehensive component library
- **Emotion** - CSS-in-JS styling solution
- **Recharts** - Data visualization charts

### Features & Utilities

- **dnd-kit** - Modern drag-and-drop library for task reordering
- **React Router DOM** - Routing capabilities
- **UUID** - Unique identifier generation for tasks
- **ESLint** - Code quality and consistency

## Project Structure

```
task-manager/
├── src/
│   ├── components/              # React components
│   │   ├── FilterBar.jsx       # Filter and search UI
│   │   ├── SortableTaskItem.jsx # Draggable task item component
│   │   ├── StatsDashboard.jsx  # Statistics and charts dashboard
│   │   └── TaskFormDialog.jsx  # Task creation/editing form
│   ├── store/                   # Redux state management
│   │   ├── store.js            # Redux store configuration
│   │   └── tasksSlice.js       # Task reducer and actions
│   ├── theme/
│   │   └── theme.js            # Material-UI theme configuration
│   ├── utils/
│   │   └── storage.js          # LocalStorage utility functions
│   ├── App.jsx                 # Root application component
│   ├── main.jsx                # React entry point
│   ├── App.css                 # Application styles
│   └── index.css               # Global styles
├── public/                      # Static assets
├── vite.config.js              # Vite configuration
├── eslint.config.js            # ESLint configuration
├── package.json                # Project dependencies
└── index.html                  # HTML entry point
```

## Application Flow

### 1. **Application Initialization**

```
index.html (entry point)
    ↓
main.jsx
    ↓
ReactDOM.createRoot() renders React app
    ↓
<Provider> wraps with Redux store
    ↓
<ThemeProvider> applies Material-UI theme
    ↓
<App /> component mounts
```

**Key Setup:**

- Redux store is configured with `tasksSlice` reducer
- Material-UI theme provider wraps the entire app
- CSS baseline normalizes browser styles

### 2. **State Management Architecture**

#### Redux Store Structure (store.js)

```javascript
{
  tasks: {
    tasks: [],              // Array of task objects
    filter: 'all',         // Filter status (all, active, completed)
    searchQuery: '',       // Current search query
    selectedCategory: 'all', // Selected category filter
    history: [],           // Undo/redo history stack
    historyIndex: -1,      // Current position in history
    loading: false,        // Async operation loading state
    error: null           // Error messages
  }
}
```

#### Redux Reducers (tasksSlice.js)

**Actions for Task Management:**

1. **addTask(task)** - Adds new task

   - Creates task with: `id`, `title`, `description`, `priority`, `categories`, `completed`, `createdAt`
   - Records in history for undo support
   - Persists to localStorage

2. **updateTask(updatedTask)** - Updates existing task

   - Finds task by ID and replaces data
   - Stores previous state in history
   - Saves changes immediately

3. **deleteTask(taskId)** - Removes task

   - Filters task from array
   - Records deletion in history for recovery
   - Updates storage

4. **toggleTask(taskId)** - Marks task complete/incomplete

   - Toggles `completed` boolean flag
   - Adds to history for undo/redo
   - Saves state

5. **reorderTasks(newTaskArray)** - Updates task order

   - Replaces entire tasks array with reordered version
   - Used for drag-and-drop operations
   - Updates storage

6. **setFilter(filterValue)** - Filters displayed tasks

   - Options: `'all'`, `'active'`, `'completed'`
   - Updates UI without modifying tasks

7. **setSearchQuery(query)** - Stores search text

   - Enables real-time search filtering
   - Case-insensitive matching

8. **setSelectedCategory(category)** - Sets active category filter

   - Shows tasks only matching category
   - `'all'` shows all categories

9. **undo()** - Reverts last change

   - Navigates backward in history
   - Restores previous task state
   - Works for add, delete, update, toggle operations

10. **redo()** - Reapplies undone change
    - Moves forward in history stack
    - Restores state after undo

### 3. **Component Hierarchy**

```
App.jsx (Main Container)
├── AppBar
│   ├── Toolbar
│   ├── Navigation Icons (Undo, Redo, etc.)
│   └── Drawer Menu
│
├── TaskFormDialog
│   ├── Input Fields (title, description)
│   ├── Priority Selector
│   └── Category Chips
│
├── FilterBar
│   ├── Search Input
│   ├── Filter Buttons (All, Active, Completed)
│   └── Category Filter
│
├── StatsDashboard (Conditionally shown)
│   └── Recharts Visualizations
│       ├── Task completion pie chart
│       ├── Priority distribution
│       └── Category breakdown
│
└── DragDropContext (dnd-kit)
    └── SortableContext
        └── Task List
            └── SortableTaskItem[] (Draggable items)
                ├── Task Title & Description
                ├── Priority Badge
                ├── Category Chips
                ├── Completion Checkbox
                └── Action Buttons (Edit, Delete)
```

### 4. **User Interaction Flows**

#### **Create New Task Flow**

```
User clicks "Add Task" button
    ↓
TaskFormDialog opens
    ↓
User fills: title, description, priority, categories
    ↓
Click "Save"
    ↓
Validate form data
    ↓
Dispatch addTask() action
    ↓
Redux: Create task object with UUID
    ↓
Update state.tasks array
    ↓
Add entry to history stack
    ↓
Save to localStorage via storage.js
    ↓
Snackbar notification shown
    ↓
UI updates with new task
```

#### **Edit Task Flow**

```
User clicks edit icon on task
    ↓
setEditingTask(task) state updates
    ↓
TaskFormDialog opens with pre-filled data
    ↓
User modifies task details
    ↓
Click "Save"
    ↓
Dispatch updateTask() action with updated task
    ↓
Redux: Find task by ID and replace
    ↓
Record previous state in history
    ↓
Persist to localStorage
    ↓
Dialog closes, UI refreshes
```

#### **Delete Task Flow**

```
User clicks delete icon
    ↓
Confirmation snackbar appears
    ↓
User confirms deletion
    ↓
Dispatch deleteTask(taskId)
    ↓
Redux: Filter out task from array
    ↓
Store deleted task in history (for undo)
    ↓
Update localStorage
    ↓
Task removed from UI
```

#### **Drag & Drop Reordering Flow**

```
User initiates drag on task item
    ↓
dnd-kit useSensors detects pointer movement (8px threshold)
    ↓
handleDragStart() fires
    ↓
User drags over other tasks
    ↓
handleDragOver() calculates closest center position
    ↓
arrayMove() reorders task array
    ↓
User releases (handleDragEnd)
    ↓
Dispatch reorderTasks() with new array
    ↓
Redux updates tasks array order
    ↓
Save new order to localStorage
    ↓
UI renders updated task list
```

#### **Search & Filter Flow**

```
User types in search box
    ↓
handleSearchChange(query)
    ↓
Dispatch setSearchQuery(query)
    ↓
Redux stores search query
    ↓
Component filters tasks:
   - tasks.filter(task =>
       task.title.includes(searchQuery) ||
       task.description.includes(searchQuery)
     )
    ↓
Filtered list displays in real-time
    ↓
User selects category filter
    ↓
Dispatch setSelectedCategory(category)
    ↓
Further filter by matching categories array
    ↓
Combined search + category results shown
```

#### **Undo/Redo Flow**

```
User performs operation (add/edit/delete task)
    ↓
Redux records action + previous state in history array
    ↓
historyIndex increments
    ↓
User clicks Undo button
    ↓
Dispatch undo() action
    ↓
Redux:
   - Retrieves history[historyIndex]
   - Reverses the operation based on type
   - Decrements historyIndex
    ↓
localStorage updated with restored state
    ↓
UI re-renders with previous state
    ↓
User clicks Redo button
    ↓
Dispatch redo() action
    ↓
Redux:
   - Increments historyIndex
   - Reapplies the operation
   - Restores state
    ↓
UI reflects redone state
```

### 5. **Data Persistence Flow**

#### **localStorage Integration** (storage.js)

```
On every task state change:
    ↓
storage.save(STORAGE_KEY, state.tasks) called
    ↓
JSON.stringify(tasks array) executed
    ↓
Data stored in browser localStorage with key: "tasks"
    ↓

On app initialization:
    ↓
storage.load(STORAGE_KEY) called
    ↓
JSON.parse() retrieves task data
    ↓
migrateTasks() ensures all tasks have categories field
    ↓
Initialize Redux state with persisted tasks
    ↓
App loads with previous session's tasks
```

### 6. **View Switching Flow**

```
User clicks "List" view button
    ↓
setView('list') updates state
    ↓
Renders: DragDropContext + SortableContext + Task items
    ↓

User clicks "Dashboard" view button
    ↓
setView('dashboard') updates state
    ↓
Renders: StatsDashboard with charts and statistics
    ↓
Charts visualize:
   - Completion rates (pie chart)
   - Priority distribution (bar chart)
   - Category breakdown
```

### 7. **Responsive Design Flow**

```
App mounts
    ↓
useMediaQuery(theme.breakpoints.down('sm')) checks screen size
    ↓
isMobile = true (< 600px) or false (>= 600px)
    ↓
Mobile (true):
   - Hide drawer on load
   - Show hamburger menu
   - Optimize spacing/padding
   - Single column layout
    ↓
Desktop (false):
   - Show drawer as sidebar
   - Full screen layout
   - Multiple columns
```

## State Flow Diagram

```
┌─────────────────┐
│   User Action   │
│  (Click, Type)  │
└────────┬────────┘
         │
         ▼
┌─────────────────────────────┐
│  Component Event Handler    │
│  (onClick, onChange, etc)   │
└────────┬────────────────────┘
         │
         ▼
┌──────────────────────┐
│ Dispatch Redux Action│
│   (addTask, etc)     │
└────────┬─────────────┘
         │
         ▼
┌──────────────────────────────┐
│  Redux Reducer (tasksSlice)  │
│  - Update state              │
│  - Record history            │
└────────┬─────────────────────┘
         │
         ▼
┌──────────────────────────┐
│ storage.save() called    │
│ (persist to localStorage)│
└────────┬─────────────────┘
         │
         ▼
┌──────────────────────┐
│  Redux Subscribers   │
│  (Components re-render)
└────────┬─────────────┘
         │
         ▼
┌──────────────────────┐
│  Browser Re-paints   │
│  UI Updated          │
└──────────────────────┘
```

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Starts Vite dev server with hot module replacement at `http://localhost:5173`

### Build

```bash
npm run build
```

Creates optimized production build in `dist/` directory

### Preview

```bash
npm run preview
```

Serves production build locally

### Linting

```bash
npm run lint
```

Checks code quality with ESLint

## Key Technical Concepts

### Redux Toolkit Benefits

- **Simplified State Management** - Less boilerplate than vanilla Redux
- **Automatic Immer Integration** - Mutate state directly in reducers
- **DevTools Support** - Debug state changes in browser
- **History Tracking** - Custom history array for undo/redo

### dnd-kit Drag & Drop

- **Sensor-based Detection** - Activates on pointer movement > 8px
- **Accessibility** - Keyboard support for drag operations
- **Performance** - Efficient DOM updates during drag
- **Sortable Context** - Manages drop zone interactions

### localStorage Strategy

- **Automatic Persistence** - Every state change saved immediately
- **Data Migration** - Handles schema updates (e.g., adding categories field)
- **Error Handling** - Graceful fallback if storage fails
- **No Backend Required** - Fully client-side operation

## Common User Workflows

### Task Lifecycle

1. Create task with title and details
2. Assign priority and categories
3. Reorder by importance (drag-drop)
4. Mark complete when done
5. Delete when no longer needed

### Organizing Tasks

1. Use categories to group related tasks
2. Filter by priority (high/medium/low)
3. Search by keyword
4. View statistics on dashboard
5. Export completed tasks

## Browser Support

- Modern browsers with localStorage support
- ES6+ JavaScript support
- CSS Grid and Flexbox support
- Minimum: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+

## Performance Optimizations

- **Lazy Component Loading** - Components split by route/view
- **Memoization** - Prevent unnecessary re-renders
- **Virtual Scrolling** - Handle large task lists efficiently
- **localStorage Batching** - Single save per operation
- **Debounced Search** - Optimize filter operations
