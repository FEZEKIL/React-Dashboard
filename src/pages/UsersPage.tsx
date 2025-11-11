import { motion } from 'framer-motion';
import { DataTable } from '../components/DataTable';
import { TeamActivity } from '../components/TeamActivity';
import { useDashboardStore } from '../store/dashboardStore';
import { UserPlus, Download, MessageCircle } from 'lucide-react';

export function UsersPage() {
  const { users } = useDashboardStore();

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Team Collaboration</h1>
          <p className="text-gray-600 mt-1">Manage your team members and track collaboration activity</p>
        </div>
        <div className="flex space-x-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors flex items-center space-x-2"
          >
            <Download className="w-4 h-4" />
            <span>Export</span>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors flex items-center space-x-2"
          >
            <UserPlus className="w-4 h-4" />
            <span>Add User</span>
          </motion.button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <DataTable users={users} />
              </div>
              <div>
                <TeamActivity activities={[
                  {
                    id: '1',
                    user: 'Alice Johnson',
                    avatar: 'https://ui-avatars.com/api/?name=Alice+Johnson&background=8b5cf6&color=fff',
                    action: 'commented on',
                    target: 'Website Redesign',
                    time: '2 minutes ago',
                    type: 'comment',
                  },
                  {
                    id: '2',
                    user: 'Bob Smith',
                    avatar: 'https://ui-avatars.com/api/?name=Bob+Smith&background=10b981&color=fff',
                    action: 'completed',
                    target: 'Header Implementation',
                    time: '1 hour ago',
                    type: 'completion',
                  },
                  {
                    id: '3',
                    user: 'Carol White',
                    avatar: 'https://ui-avatars.com/api/?name=Carol+White&background=f59e0b&color=fff',
                    action: 'was assigned to',
                    target: 'Mobile App Design',
                    time: '3 hours ago',
                    type: 'assignment',
                  },
                  {
                    id: '4',
                    user: 'David Lee',
                    avatar: 'https://ui-avatars.com/api/?name=David+Lee&background=3b82f6&color=fff',
                    action: 'mentioned you in',
                    target: 'API Integration',
                    time: '5 hours ago',
                    type: 'mention',
                  },
                  {
                    id: '5',
                    user: 'Emma Davis',
                    avatar: 'https://ui-avatars.com/api/?name=Emma+Davis&background=ec4899&color=fff',
                    action: 'completed',
                    target: 'Database Setup',
                    time: '1 day ago',
                    type: 'completion',
                  },
                ]} />
              </div>
            </div>
    </div>
  );
}
