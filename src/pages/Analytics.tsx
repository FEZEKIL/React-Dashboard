import { motion } from 'framer-motion';
import { AreaChart } from '../components/AreaChart';
import { BarChart3, TrendingUp, TrendingDown, Activity } from 'lucide-react';
import { useDashboardStore } from '../store/dashboardStore';

const projectCompletionData = [
  { label: 'Jan', value: 2 },
  { label: 'Feb', value: 5 },
  { label: 'Mar', value: 8 },
  { label: 'Apr', value: 12 },
  { label: 'May', value: 18 },
  { label: 'Jun', value: 24 },
];

const taskCompletionData = [
  { label: 'Jan', value: 15 },
  { label: 'Feb', value: 28 },
  { label: 'Mar', value: 35 },
  { label: 'Apr', value: 52 },
  { label: 'May', value: 78 },
  { label: 'Jun', value: 112 },
];

export function Analytics() {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-gray-900">Project Analytics</h1>
        <p className="text-gray-600 mt-1">Deep dive into your project performance metrics</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl shadow-sm p-6 border border-gray-100"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-600">Active Projects</h3>
            <BarChart3 className="w-5 h-5 text-blue-500" />
          </div>
          <p className="text-3xl font-bold text-gray-900">24</p>
          <p className="text-sm text-green-600 mt-2">+2 from last month</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl shadow-sm p-6 border border-gray-100"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-600">Tasks Completed</h3>
            <Activity className="w-5 h-5 text-green-500" />
          </div>
          <p className="text-3xl font-bold text-gray-900">158</p>
          <p className="text-sm text-green-600 mt-2">+24 from last month</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-xl shadow-sm p-6 border border-gray-100"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-600">On-time Delivery</h3>
            <TrendingUp className="w-5 h-5 text-green-500" />
          </div>
          <p className="text-3xl font-bold text-gray-900">87%</p>
          <p className="text-sm text-green-600 mt-2">+3% from last month</p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AreaChart data={projectCompletionData} color="#8b5cf6" height={250} />
        <AreaChart data={taskCompletionData} color="#10b981" height={250} />
      </div>
    </div>
  );
}
