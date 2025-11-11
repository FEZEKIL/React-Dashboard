import { useState } from 'react';
import { useDashboardStore } from '../store/dashboardStore';
import { TaskCard } from './TaskCard';
import { motion } from 'framer-motion';

const KANBAN_COLUMNS = [
  { id: 'todo', title: 'To Do', color: 'bg-gray-200' },
  { id: 'in-progress', title: 'In Progress', color: 'bg-blue-200' },
  { id: 'review', title: 'Review', color: 'bg-yellow-200' },
  { id: 'done', title: 'Done', color: 'bg-green-200' },
];

export function KanbanBoard() {
  const { tasks, updateTaskStatus } = useDashboardStore();
  const [draggedTask, setDraggedTask] = useState<string | null>(null);
  const [dropTarget, setDropTarget] = useState<string | null>(null);

  const handleDragStart = (taskId: string) => {
    setDraggedTask(taskId);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleDragEnter = (status: string) => {
    setDropTarget(status);
  };

  const handleDragLeave = () => {
    setDropTarget(null);
  };

  const handleDrop = (status: string) => {
    if (draggedTask) {
      updateTaskStatus(draggedTask, status as any);
      setDraggedTask(null);
      setDropTarget(null);
    }
  };

  return (
    <div className="flex space-x-4 overflow-x-auto pb-4">
      {KANBAN_COLUMNS.map((column) => (
        <div
          key={column.id}
          className={`flex-shrink-0 w-72 rounded-lg transition-all duration-200 ${
            dropTarget === column.id ? 'bg-indigo-50 ring-2 ring-indigo-300' : 'bg-gray-50'
          }`}
          onDragOver={handleDragOver}
          onDragEnter={() => handleDragEnter(column.id)}
          onDragLeave={handleDragLeave}
          onDrop={() => handleDrop(column.id)}
        >
          <div className={`p-3 rounded-t-lg ${column.color}`}>
            <h3 className="font-semibold text-gray-800">
              {column.title} <span className="text-gray-600">({tasks.filter(t => t.status === column.id).length})</span>
            </h3>
          </div>
          <div className="p-3 space-y-3 min-h-[500px]">
            {tasks
              .filter((task) => task.status === column.id)
              .map((task) => (
                <motion.div
                  key={task.id}
                  draggable
                  onDragStart={() => handleDragStart(task.id)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="cursor-grab active:cursor-grabbing"
                >
                  <TaskCard
                    id={task.id}
                    projectId={task.projectId}
                    title={task.title}
                    description={task.description}
                    assignee={task.assignee}
                    status={task.status}
                    priority={task.priority}
                    dueDate={task.dueDate}
                    createdAt={task.createdAt}
                  />
                </motion.div>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}