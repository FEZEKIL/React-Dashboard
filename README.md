# Project Management Dashboard

A comprehensive project management dashboard built with React, TypeScript, and Vite. This application provides tools for managing projects, tracking tasks, visualizing timelines, and collaborating with team members.

## Features

### Dashboard Overview
- High-level project metrics and KPIs
- Team member statistics
- Quick access to recent activities

### Project Management
- Project tracking with status, progress, and timelines
- Detailed project information including team assignments
- Project creation and management

### Task Management
- **Kanban Board**: Drag-and-drop task management with columns for To Do, In Progress, Review, and Done
- Task assignment with priority levels
- Due date tracking and overdue notifications

### Timeline Visualization
- **Gantt Chart**: Visualize project timelines and task dependencies
- Critical path identification for key tasks
- Progress tracking across all projects

### Resource Management
- Resource allocation tracking
- Availability monitoring for team members and equipment
- Resource utilization reports

### Team Collaboration
- Team member directory with roles and status
- Activity feed showing recent team actions
- Communication tools integration

## Technology Stack

- **Frontend**: React 19 with TypeScript
- **Build Tool**: Vite 7
- **State Management**: Zustand
- **Routing**: React Router v7
- **Styling**: Tailwind CSS with PostCSS
- **UI Components**: Lucide React icons, Framer Motion animations
- **Data Fetching**: Axios
- **Linting**: ESLint with TypeScript support

## Project Structure

```
src/
├── components/          # Reusable UI components
├── hooks/              # Custom React hooks
├── layouts/            # Page layouts and structure
├── pages/              # Individual page components
├── store/              # Zustand store for global state
├── types/              # TypeScript type definitions
├── utils/              # Utility functions
└── App.tsx             # Main application component
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## Key Components

### Kanban Board
Drag-and-drop task management interface with four columns:
- **To Do**: Tasks that need to be started
- **In Progress**: Tasks currently being worked on
- **Review**: Tasks awaiting review or approval
- **Done**: Completed tasks

### Gantt Chart
Timeline visualization showing:
- Project and task durations
- Dependencies between tasks
- Critical path highlighting
- Progress indicators

### Resource Allocation
Visualization of:
- Team member availability
- Equipment utilization
- Software license usage

## Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`
4. Open your browser to the provided local URL

## Contributing

This project is a demonstration application. Feel free to fork and modify for your own use cases.