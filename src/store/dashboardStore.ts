import { create } from 'zustand';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar: string;
  status: 'active' | 'inactive';
  lastLogin: string;
}

interface Project {
  id: string;
  name: string;
  description: string;
  status: 'planning' | 'in-progress' | 'review' | 'completed';
  progress: number;
  startDate: string;
  endDate: string;
  manager: string;
  team: string[];
  priority: 'low' | 'medium' | 'high' | 'critical';
}

interface Task {
  id: string;
  projectId: string;
  title: string;
  description: string;
  assignee: string;
  status: 'todo' | 'in-progress' | 'review' | 'done';
  priority: 'low' | 'medium' | 'high' | 'critical';
  dueDate: string;
  createdAt: string;
}

interface Resource {
  id: string;
  name: string;
  type: 'human' | 'equipment' | 'software';
  availability: number; // percentage
  assignedTo: string[];
}

interface DashboardState {
  sidebarOpen: boolean;
  currentUser: {
    name: string;
    email: string;
    avatar: string;
    role: string;
  };
  stats: {
    totalUsers: number;
    activeProjects: number;
    pendingTasks: number;
    completedTasks: number;
  };
  users: User[];
  projects: Project[];
  tasks: Task[];
  resources: Resource[];
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  updateStats: (stats: Partial<DashboardState['stats']>) => void;
  updateTaskStatus: (taskId: string, status: Task['status']) => void;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  sidebarOpen: true,
  currentUser: {
    name: 'John Doe',
    email: 'john.doe@company.com',
    avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=6366f1&color=fff',
    role: 'Project Manager',
  },
  stats: {
    totalUsers: 2847,
    activeProjects: 24,
    pendingTasks: 42,
    completedTasks: 158,
  },
  users: [
    {
      id: '1',
      name: 'Alice Johnson',
      email: 'alice.j@company.com',
      role: 'Project Manager',
      avatar: 'https://ui-avatars.com/api/?name=Alice+Johnson&background=8b5cf6&color=fff',
      status: 'active',
      lastLogin: '2 hours ago',
    },
    {
      id: '2',
      name: 'Bob Smith',
      email: 'bob.smith@company.com',
      role: 'Developer',
      avatar: 'https://ui-avatars.com/api/?name=Bob+Smith&background=10b981&color=fff',
      status: 'active',
      lastLogin: '5 hours ago',
    },
    {
      id: '3',
      name: 'Carol White',
      email: 'carol.w@company.com',
      role: 'Designer',
      avatar: 'https://ui-avatars.com/api/?name=Carol+White&background=f59e0b&color=fff',
      status: 'active',
      lastLogin: '1 day ago',
    },
    {
      id: '4',
      name: 'David Lee',
      email: 'david.lee@company.com',
      role: 'Developer',
      avatar: 'https://ui-avatars.com/api/?name=David+Lee&background=3b82f6&color=fff',
      status: 'inactive',
      lastLogin: '3 days ago',
    },
    {
      id: '5',
      name: 'Emma Davis',
      email: 'emma.d@company.com',
      role: 'QA Engineer',
      avatar: 'https://ui-avatars.com/api/?name=Emma+Davis&background=ec4899&color=fff',
      status: 'active',
      lastLogin: '30 minutes ago',
    },
  ],
  projects: [
    {
      id: 'p1',
      name: 'Website Redesign',
      description: 'Complete overhaul of company website',
      status: 'in-progress',
      progress: 65,
      startDate: '2023-01-15',
      endDate: '2023-04-30',
      manager: 'Alice Johnson',
      team: ['1', '2', '3'],
      priority: 'high',
    },
    {
      id: 'p2',
      name: 'Mobile App Development',
      description: 'Native mobile application for iOS and Android',
      status: 'planning',
      progress: 15,
      startDate: '2023-03-01',
      endDate: '2023-08-15',
      manager: 'Emma Davis',
      team: ['1', '4', '5'],
      priority: 'high',
    },
    {
      id: 'p3',
      name: 'API Integration',
      description: 'Integration with third-party payment systems',
      status: 'review',
      progress: 90,
      startDate: '2023-02-10',
      endDate: '2023-03-31',
      manager: 'Bob Smith',
      team: ['2', '4'],
      priority: 'medium',
    },
    {
      id: 'p4',
      name: 'Database Migration',
      description: 'Migration to cloud-based database solution',
      status: 'in-progress',
      progress: 40,
      startDate: '2023-02-20',
      endDate: '2023-05-20',
      manager: 'Carol White',
      team: ['3', '5'],
      priority: 'critical',
    },
  ],
  tasks: [
    {
      id: 't1',
      projectId: 'p1',
      title: 'Create wireframes',
      description: 'Design initial wireframes for homepage and key pages',
      assignee: '3',
      status: 'done',
      priority: 'high',
      dueDate: '2023-02-15',
      createdAt: '2023-01-20',
    },
    {
      id: 't2',
      projectId: 'p1',
      title: 'Implement header component',
      description: 'Code the responsive header with navigation',
      assignee: '2',
      status: 'in-progress',
      priority: 'medium',
      dueDate: '2023-03-10',
      createdAt: '2023-02-25',
    },
    {
      id: 't3',
      projectId: 'p2',
      title: 'Research native frameworks',
      description: 'Compare React Native vs Flutter for our needs',
      assignee: '4',
      status: 'review',
      priority: 'high',
      dueDate: '2023-03-20',
      createdAt: '2023-03-05',
    },
    {
      id: 't4',
      projectId: 'p3',
      title: 'Test payment endpoints',
      description: 'Verify all payment gateway integrations',
      assignee: '5',
      status: 'todo',
      priority: 'critical',
      dueDate: '2023-03-25',
      createdAt: '2023-03-15',
    },
    {
      id: 't5',
      projectId: 'p4',
      title: 'Setup cloud infrastructure',
      description: 'Configure AWS RDS and migration tools',
      assignee: '2',
      status: 'in-progress',
      priority: 'critical',
      dueDate: '2023-03-30',
      createdAt: '2023-02-25',
    },
  ],
  resources: [
    {
      id: 'r1',
      name: 'Alice Johnson',
      type: 'human',
      availability: 80,
      assignedTo: ['p1', 'p2'],
    },
    {
      id: 'r2',
      name: 'Bob Smith',
      type: 'human',
      availability: 60,
      assignedTo: ['p1', 'p3', 'p4'],
    },
    {
      id: 'r3',
      name: 'Development Server',
      type: 'equipment',
      availability: 95,
      assignedTo: ['p1', 'p2', 'p4'],
    },
    {
      id: 'r4',
      name: 'Design Software License',
      type: 'software',
      availability: 100,
      assignedTo: ['p1'],
    },
  ],
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  updateStats: (stats) => set((state) => ({ stats: { ...state.stats, ...stats } })),
  updateTaskStatus: (taskId, status) => set((state) => ({
    tasks: state.tasks.map(task => 
      task.id === taskId ? { ...task, status } : task
    ),
    stats: {
      ...state.stats,
      pendingTasks: state.tasks.filter(t => t.status !== 'done' && t.id !== taskId).length + (status !== 'done' ? 1 : 0),
      completedTasks: state.tasks.filter(t => t.status === 'done' && t.id !== taskId).length + (status === 'done' ? 1 : 0),
    }
  })),
}));
