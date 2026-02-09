/**
 * TaskList Component
 *
 * Modern responsive grid of tasks with gradient progress indicator
 */

'use client';

import { Task } from '@/types/task';
import TaskItem from './TaskItem';

interface TaskListProps {
  tasks: Task[];
  onToggleComplete: (taskId: number) => void;
  onEdit?: (task: Task) => void;
  onDelete?: (task: Task) => void;
}

export default function TaskList({ tasks, onToggleComplete, onEdit, onDelete }: TaskListProps) {
  // Sort tasks: incomplete first, then completed
  const sortedTasks = [...tasks].sort((a, b) => {
    if (a.is_completed === b.is_completed) {
      // If same completion status, sort by created date (newest first)
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    }
    // Incomplete tasks first
    return a.is_completed ? 1 : -1;
  });

  // Calculate task counts
  const completedCount = tasks.filter((t) => t.is_completed).length;
  const totalCount = tasks.length;
  const progressPercentage = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  return (
    <div>
      {/* Progress Card */}
      <div className="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-2xl p-6 mb-6 border-2 border-primary-200 shadow-md">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="text-lg font-bold text-neutral-900">Your Progress</h3>
            <p className="text-sm text-neutral-600">
              <span className="font-bold text-primary-700">{completedCount}</span> of{' '}
              <span className="font-bold text-neutral-700">{totalCount}</span> tasks completed
            </p>
          </div>
          <div className="text-3xl font-bold text-primary-600">
            {Math.round(progressPercentage)}%
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-white rounded-full h-3 overflow-hidden shadow-inner">
          <div
            className="h-full bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      {/* Responsive grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {sortedTasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggleComplete={onToggleComplete}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
}
