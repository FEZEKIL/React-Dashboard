import { Users, FolderKanban, CheckCircle, Clock, TrendingUp } from 'lucide-react';
import { StatCard } from '../components/StatCard';
import { AreaChart } from '../components/AreaChart';
import { DataTable } from '../components/DataTable';
import { useDashboardStore } from '../store/dashboardStore';
import { motion } from 'framer-motion';

const projectProgressData = [
  { label: 'Jan', value: 2 },
  { label: 'Feb', value: 5 },
  { label: 'Mar', value: 8 },
  { label: 'Apr', value: 12 },
  { label: 'May', value: 18 },
  { label: 'Jun', value: 24 },
];

export function Overview() {
  const { stats, users } = useDashboardStore();

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Project Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back! Here's what's happening with your projects today.</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Team Members"
          value={stats.totalUsers.toLocaleString()}
          icon={Users}
          trend={12.5}
          color="blue"
        />
        <StatCard
          title="Active Projects"
          value={stats.activeProjects}
          icon={FolderKanban}
          trend={8.2}
          color="green"
        />
        <StatCard
          title="Pending Tasks"
          value={stats.pendingTasks}
          icon={Clock}
          trend={-2.1}
          color="purple"
        />
        <StatCard
          title="Completed Tasks"
          value={stats.completedTasks}
          icon={CheckCircle}
          trend={15.3}
          color="orange"
        />
      </div>

      <AreaChart data={projectProgressData} />

      <DataTable users={users.slice(0, 5)} />
    </div>
  );
}
