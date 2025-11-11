import { motion } from 'framer-motion';

interface ResourceData {
  name: string;
  type: 'human' | 'equipment' | 'software';
  availability: number;
  assigned: number;
  color: string;
}

interface ResourceChartProps {
  data: ResourceData[];
}

export function ResourceChart({ data }: ResourceChartProps) {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'human':
        return (
          <div className="w-3 h-3 rounded-full bg-blue-500"></div>
        );
      case 'equipment':
        return (
          <div className="w-3 h-3 rounded-sm bg-green-500"></div>
        );
      case 'software':
        return (
          <div className="w-3 h-3 rounded-sm bg-purple-500"></div>
        );
      default:
        return (
          <div className="w-3 h-3 rounded-full bg-gray-500"></div>
        );
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'human':
        return 'Human';
      case 'equipment':
        return 'Equipment';
      case 'software':
        return 'Software';
      default:
        return 'Other';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Resource Allocation</h3>
      <div className="space-y-4">
        {data.map((resource, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="space-y-2"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                {getTypeIcon(resource.type)}
                <span className="text-sm font-medium text-gray-900">{resource.name}</span>
                <span className="text-xs text-gray-500">({getTypeLabel(resource.type)})</span>
              </div>
              <div className="text-sm font-medium text-gray-900">
                {resource.assigned}/{resource.availability} assigned
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="h-2 rounded-full"
                style={{ 
                  width: `${(resource.assigned / resource.availability) * 100}%`,
                  backgroundColor: resource.color
                }}
              ></div>
            </div>
            <div className="flex justify-between text-xs text-gray-500">
              <span>0%</span>
              <span>100%</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}