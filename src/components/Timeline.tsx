import { motion } from 'framer-motion';
import { Calendar, Flag } from 'lucide-react';

interface TimelineEvent {
  id: string;
  projectId: string;
  projectName: string;
  title: string;
  date: string;
  type: 'milestone' | 'deadline' | 'meeting' | 'delivery';
  priority: 'low' | 'medium' | 'high' | 'critical';
}

interface TimelineProps {
  events: TimelineEvent[];
}

export function Timeline({ events }: TimelineProps) {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'milestone':
        return <Flag className="w-4 h-4" />;
      case 'deadline':
        return <Calendar className="w-4 h-4" />;
      case 'meeting':
        return <div className="w-4 h-4 rounded-full bg-blue-500"></div>;
      case 'delivery':
        return <div className="w-4 h-4 rounded-full bg-green-500"></div>;
      default:
        return <Calendar className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'milestone':
        return 'border-l-purple-500';
      case 'deadline':
        return 'border-l-red-500';
      case 'meeting':
        return 'border-l-blue-500';
      case 'delivery':
        return 'border-l-green-500';
      default:
        return 'border-l-gray-500';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Project Timeline</h3>
      <div className="space-y-6">
        {events.map((event, index) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`flex items-start pl-6 border-l-4 ${getTypeColor(event.type)}`}
          >
            <div className="mr-4 mt-1 p-2 bg-white rounded-full border border-gray-200 shadow-sm">
              {getTypeIcon(event.type)}
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h4 className="font-medium text-gray-900">{event.title}</h4>
                <span className="text-sm text-gray-500">{formatDate(event.date)}</span>
              </div>
              <p className="text-sm text-gray-600 mt-1">{event.projectName}</p>
              <div className="flex items-center mt-2">
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                  event.priority === 'critical' ? 'bg-red-100 text-red-800' :
                  event.priority === 'high' ? 'bg-orange-100 text-orange-800' :
                  event.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-green-100 text-green-800'
                }`}>
                  {event.priority}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}