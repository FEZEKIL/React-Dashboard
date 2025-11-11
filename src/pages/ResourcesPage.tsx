import { motion } from 'framer-motion';
import { ResourceChart } from '../components/ResourceChart';
import { useDashboardStore } from '../store/dashboardStore';
import { BarChart3, Filter, Plus } from 'lucide-react';

export function ResourcesPage() {
  const { resources, projects } = useDashboardStore();

  // Transform resources data for the chart
  const resourceData = resources.map(resource => {
    // For human resources, we'll use a fixed availability of 100
    // For equipment/software, we'll use the actual availability value
    const availability = resource.type === 'human' ? 100 : resource.availability;
    
    // Calculate assigned amount based on how many projects they're assigned to
    const assigned = resource.assignedTo.length * (resource.type === 'human' ? 20 : 10);
    
    return {
      name: resource.name,
      type: resource.type,
      availability,
      assigned: Math.min(assigned, availability),
      color: resource.type === 'human' ? '#6366f1' : 
             resource.type === 'equipment' ? '#10b981' : '#8b5cf6'
    };
  });

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Resource Allocation</h1>
          <p className="text-gray-600 mt-1">Track and manage your team and equipment resources</p>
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
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add Resource</span>
          </motion.button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ResourceChart data={resourceData} />
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Resource Summary</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                <span className="text-gray-700">Human Resources</span>
              </div>
              <span className="font-medium text-gray-900">
                {resources.filter(r => r.type === 'human').length}
              </span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 rounded-sm bg-green-500"></div>
                <span className="text-gray-700">Equipment</span>
              </div>
              <span className="font-medium text-gray-900">
                {resources.filter(r => r.type === 'equipment').length}
              </span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 rounded-sm bg-purple-500"></div>
                <span className="text-gray-700">Software</span>
              </div>
              <span className="font-medium text-gray-900">
                {resources.filter(r => r.type === 'software').length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}