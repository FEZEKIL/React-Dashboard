import { useState, useEffect } from 'react';
import { useDashboardStore } from '../store/dashboardStore';
import { formatDate, getDaysBetweenDates, parseDate } from '../utils/dateUtils';
import { motion } from 'framer-motion';

interface GanttTask {
  id: string;
  projectId: string;
  projectName: string;
  title: string;
  startDate: string;
  endDate: string;
  progress: number;
  priority: 'low' | 'medium' | 'high' | 'critical';
  assigneeName: string;
  status: 'todo' | 'in-progress' | 'review' | 'done';
  isCriticalPath: boolean;
  dependencies: string[];
}

export function GanttChart() {
  const { projects, tasks, users } = useDashboardStore();
  const [ganttTasks, setGanttTasks] = useState<GanttTask[]>([]);
  const [timeframe, setTimeframe] = useState<{ start: string; end: string }>({ 
    start: '', 
    end: '' 
  });

  // Calculate the overall timeframe for the Gantt chart
  useEffect(() => {
    if (projects.length === 0) return;
    
    const allDates = [
      ...projects.map(p => new Date(p.startDate)),
      ...projects.map(p => new Date(p.endDate)),
      ...tasks.map(t => new Date(t.dueDate))
    ];
    
    const startDate = new Date(Math.min(...allDates.map(d => d.getTime())));
    const endDate = new Date(Math.max(...allDates.map(d => d.getTime())));
    
    // Add some padding to the timeframe
    startDate.setDate(startDate.getDate() - 7);
    endDate.setDate(endDate.getDate() + 7);
    
    setTimeframe({
      start: startDate.toISOString().split('T')[0],
      end: endDate.toISOString().split('T')[0]
    });
    
    // Transform tasks for Gantt display
    const transformedTasks: GanttTask[] = tasks.map(task => {
      const project = projects.find(p => p.id === task.projectId);
      const assignee = users.find(u => u.id === task.assignee);
      
      return {
        id: task.id,
        projectId: task.projectId,
        projectName: project?.name || 'Unknown Project',
        title: task.title,
        startDate: task.createdAt,
        endDate: task.dueDate,
        progress: task.status === 'done' ? 100 : 
                 task.status === 'in-progress' ? 50 : 
                 task.status === 'review' ? 75 : 0,
        priority: task.priority,
        assigneeName: assignee?.name || 'Unassigned',
        status: task.status,
        isCriticalPath: false, // For now, we'll set this to false
        dependencies: [] // For now, we'll set this to empty array
      };
    });
    
    // Identify critical path tasks (simplified algorithm)
    // In a real implementation, this would use a more complex algorithm
    // For now, we'll mark tasks with critical priority or those that are overdue
    const tasksWithCriticalPath = transformedTasks.map(task => {
      const isCritical = task.priority === 'critical' || 
                        parseDate(task.endDate) < new Date() && task.status !== 'done';
      return {
        ...task,
        isCriticalPath: isCritical
      };
    });
    
    setGanttTasks(tasksWithCriticalPath);
  }, [projects, tasks, users]);

  // Calculate the number of days in the timeframe
  const totalDays = getDaysBetweenDates(timeframe.start, timeframe.end);
  
  // Generate timeline headers
  const generateTimelineHeaders = () => {
    const headers = [];
    const startDate = new Date(timeframe.start);
    
    for (let i = 0; i <= totalDays; i++) {
      const currentDate = new Date(startDate);
      currentDate.setDate(startDate.getDate() + i);
      
      headers.push({
        date: currentDate.toISOString().split('T')[0],
        day: currentDate.getDate(),
        month: currentDate.toLocaleDateString('en-US', { month: 'short' }),
        isMonthStart: currentDate.getDate() === 1
      });
    }
    
    return headers;
  };
  
  const timelineHeaders = generateTimelineHeaders();
  
  // Calculate position and width for a task bar
  const calculateTaskPosition = (startDate: string, endDate: string) => {
    const startOffset = getDaysBetweenDates(timeframe.start, startDate);
    const duration = getDaysBetweenDates(startDate, endDate);
    
    const left = (startOffset / totalDays) * 100;
    const width = (duration / totalDays) * 100;
    
    return { left: `${left}%`, width: `${width}%` };
  };
  
  // Get priority color
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };
  
  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'done': return 'bg-green-500';
      case 'in-progress': return 'bg-blue-500';
      case 'review': return 'bg-yellow-500';
      case 'todo': return 'bg-gray-300';
      default: return 'bg-gray-300';
    }
  };

  if (projects.length === 0 || tasks.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <p className="text-gray-500 text-center">No projects or tasks available to display in Gantt chart</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-6 border-b border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900">Project Gantt Chart</h3>
        <p className="text-gray-600 mt-1">Timeline view of all projects and tasks</p>
      </div>
      
      <div className="overflow-x-auto">
        {/* Timeline Header */}
        <div className="min-w-full border-b border-gray-200">
          <div className="flex h-12">
            {/* Project column */}
            <div className="w-64 flex-shrink-0 border-r border-gray-200 bg-gray-50 flex items-center px-4 font-medium text-gray-700">
              Tasks
            </div>
            
            {/* Timeline columns */}
            <div className="flex-grow relative">
              <div className="flex h-full">
                {timelineHeaders.map((header, index) => (
                  <div 
                    key={index} 
                    className="flex-shrink-0 border-r border-gray-100 flex flex-col items-center justify-center"
                    style={{ width: `${100 / totalDays}%` }}
                  >
                    <div className="text-xs font-medium text-gray-500">
                      {header.day}
                    </div>
                    {header.isMonthStart && (
                      <div className="text-xs text-gray-700 mt-1">
                        {header.month}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        {/* Task Rows */}
        <div className="min-w-full">
          {ganttTasks.map((task, index) => {
            const position = calculateTaskPosition(task.startDate, task.endDate);
            
            return (
              <motion.div
                key={task.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.05 }}
                className="flex h-16 border-b border-gray-100 hover:bg-gray-50"
              >
                {/* Task Info */}
                <div className="w-64 flex-shrink-0 border-r border-gray-200 p-3">
                  <div className="font-medium text-gray-900 text-sm truncate">{task.title}</div>
                  <div className="text-xs text-gray-500 truncate">{task.projectName}</div>
                  <div className="flex items-center mt-1">
                    <span className={`inline-block w-2 h-2 rounded-full mr-1 ${getPriorityColor(task.priority)}`}></span>
                    <span className="text-xs text-gray-500">{task.assigneeName}</span>
                  </div>
                </div>
                
                {/* Timeline Bar */}
                <div className="flex-grow relative p-2">
                  <div className="absolute top-1/2 transform -translate-y-1/2 h-6 rounded-md overflow-hidden">
                    <div 
                      className={`h-full bg-gray-200 relative ${task.isCriticalPath ? 'ring-2 ring-red-500' : ''}`}
                      style={{ width: position.width, left: position.left }}
                    >
                      <div 
                        className={`h-full ${getStatusColor(task.status)} ${task.isCriticalPath ? 'brightness-125' : ''}`}
                        style={{ width: `${task.progress}%` }}
                      ></div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-xs font-medium text-white mix-blend-difference">
                          {task.progress}%
                        </span>
                      </div>
                      {task.isCriticalPath && (
                        <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
      
      {/* Legend */}
      <div className="p-4 border-t border-gray-100 bg-gray-50">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-gray-300 rounded mr-2"></div>
            <span className="text-xs text-gray-600">To Do</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-blue-500 rounded mr-2"></div>
            <span className="text-xs text-gray-600">In Progress</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-yellow-500 rounded mr-2"></div>
            <span className="text-xs text-gray-600">Review</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-green-500 rounded mr-2"></div>
            <span className="text-xs text-gray-600">Done</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-red-500 rounded mr-2"></div>
            <span className="text-xs text-gray-600">Critical</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-orange-500 rounded mr-2"></div>
            <span className="text-xs text-gray-600">High</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-yellow-500 rounded mr-2"></div>
            <span className="text-xs text-gray-600">Medium</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-green-500 rounded mr-2"></div>
            <span className="text-xs text-gray-600">Low</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-red-500 rounded-full border border-white mr-2"></div>
            <span className="text-xs text-gray-600">Critical Path</span>
          </div>
        </div>
      </div>
    </div>
  );
}