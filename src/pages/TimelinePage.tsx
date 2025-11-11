import { motion } from 'framer-motion';
import { Timeline } from '../components/Timeline';
import { useDashboardStore } from '../store/dashboardStore';
import { Calendar, Filter } from 'lucide-react';

export function TimelinePage() {
  const { projects, tasks } = useDashboardStore();

  // Generate timeline events from projects and tasks
  const timelineEvents = [
    ...projects.map(project => ({
      id: project.id,
      projectId: project.id,
      projectName: project.name,
      title: `${project.name} - Start Date`,
      date: project.startDate,
      type: 'milestone' as const,
      priority: project.priority
    })),
    ...projects.map(project => ({
      id: `${project.id}-end`,
      projectId: project.id,
      projectName: project.name,
      title: `${project.name} - End Date`,
      date: project.endDate,
      type: 'deadline' as const,
      priority: project.priority
    })),
    ...tasks.map(task => ({
      id: task.id,
      projectId: task.projectId,
      projectName: projects.find(p => p.id === task.projectId)?.name || 'Unknown Project',
      title: task.title,
      date: task.dueDate,
      type: 'deadline' as const,
      priority: task.priority
    }))
  ].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Project Timeline</h1>
          <p className="text-gray-600 mt-1">Track important dates and milestones across all projects</p>
        </div>
        <div className="flex space-x-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors flex items-center space-x-2"
          >
            <Filter className="w-4 h-4" />
            <span>Filter</span>
          </motion.button>
        </div>
      </motion.div>

      <Timeline events={timelineEvents} />
    </div>
  );
}