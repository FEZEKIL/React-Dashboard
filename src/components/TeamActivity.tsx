import { motion } from 'framer-motion';
import { MessageCircle, CheckCircle, Clock, UserPlus } from 'lucide-react';

interface Activity {
  id: string;
  user: string;
  avatar: string;
  action: string;
  target: string;
  time: string;
  type: 'comment' | 'completion' | 'assignment' | 'mention';
}

interface TeamActivityProps {
  activities: Activity[];
}

export function TeamActivity({ activities }: TeamActivityProps) {
  const getActionIcon = (type: string) => {
    switch (type) {
      case 'comment':
        return <MessageCircle className="w-4 h-4" />;
      case 'completion':
        return <CheckCircle className="w-4 h-4" />;
      case 'assignment':
        return <UserPlus className="w-4 h-4" />;
      case 'mention':
        return <MessageCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const getActionColor = (type: string) => {
    switch (type) {
      case 'comment':
        return 'bg-blue-100 text-blue-600';
      case 'completion':
        return 'bg-green-100 text-green-600';
      case 'assignment':
        return 'bg-purple-100 text-purple-600';
      case 'mention':
        return 'bg-yellow-100 text-yellow-600';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Team Activity</h3>
      <div className="space-y-4">
        {activities.map((activity, index) => (
          <motion.div
            key={activity.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className="flex items-start space-x-3"
          >
            <div className={`p-2 rounded-full ${getActionColor(activity.type)}`}>
              {getActionIcon(activity.type)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2">
                <img
                  src={activity.avatar}
                  alt={activity.user}
                  className="w-6 h-6 rounded-full"
                />
                <p className="text-sm text-gray-900">
                  <span className="font-medium">{activity.user}</span> {activity.action}{' '}
                  <span className="font-medium">{activity.target}</span>
                </p>
              </div>
              <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}