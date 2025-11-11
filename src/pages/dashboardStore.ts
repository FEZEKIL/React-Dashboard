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
    revenue: number;
    growth: number;
  };
  users: User[];
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  updateStats: (stats: Partial<DashboardState['stats']>) => void;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  sidebarOpen: true,
  currentUser: {
    name: 'John Doe',
    email: 'john.doe@company.com',
    avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=6366f1&color=fff',
    role: 'Administrator',
  },
  stats: {
    totalUsers: 2847,
    activeProjects: 124,
    revenue: 58693,
    growth: 12.5,
  },
  users: [
    {
      id: '1',
      name: 'Alice Johnson',
      email: 'alice.j@company.com',
      role: 'Manager',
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
      role: 'Manager',
      avatar: 'https://ui-avatars.com/api/?name=Emma+Davis&background=ec4899&color=fff',
      status: 'active',
      lastLogin: '30 minutes ago',
    },
  ],
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  updateStats: (stats) => set((state) => ({ stats: { ...state.stats, ...stats } })),
}));
