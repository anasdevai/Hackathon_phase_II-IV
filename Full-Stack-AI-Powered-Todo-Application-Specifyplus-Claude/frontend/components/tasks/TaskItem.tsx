/**
 * TaskItem Component
 *
 * Modern task card with gradient accents, smooth animations, and professional styling
 */

'use client';

import { Task } from '@/types/task';
import { memo } from 'react';

interface TaskItemProps {
  task: Task;
  onToggleComplete: (taskId: number) => void;
  onEdit?: (task: Task) => void;
  onDelete?: (task: Task) => void;
}

function TaskItem({ task, onToggleComplete, onEdit, onDelete }: TaskItemProps) {
  return (
    <div
      className={`bg-white rounded-2xl shadow-md border-2 p-5 hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] ${
        task.is_completed
          ? 'border-accent-200 bg-gradient-to-br from-white to-accent-50/30'
          : 'border-neutral-200 hover:border-primary-300'
      }`}
    >
      <div className="flex items-start gap-4">
        {/* Custom Checkbox */}
        <div className="relative flex-shrink-0 mt-1">
          <input
            type="checkbox"
            checked={task.is_completed}
            onChange={() => onToggleComplete(task.id)}
            className="peer sr-only"
            id={`task-${task.id}`}
            aria-label={`Mark "${task.title}" as ${task.is_completed ? 'incomplete' : 'complete'}`}
          />
          <label
            htmlFor={`task-${task.id}`}
            className={`flex items-center justify-center w-6 h-6 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
              task.is_completed
                ? 'bg-gradient-to-br from-accent-500 to-accent-600 border-accent-600'
                : 'border-neutral-300 hover:border-primary-500 bg-white'
            }`}
          >
            {task.is_completed && (
              <svg
                className="w-4 h-4 text-white"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="3"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M5 13l4 4L19 7" />
              </svg>
            )}
          </label>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h3
            className={`text-lg font-bold mb-2 transition-all duration-200 ${
              task.is_completed
                ? 'line-through text-neutral-500'
                : 'text-neutral-900'
            }`}
          >
            {task.title}
          </h3>
          {task.description && (
            <p
              className={`text-sm mb-3 leading-relaxed transition-all duration-200 ${
                task.is_completed
                  ? 'line-through text-neutral-400'
                  : 'text-neutral-600'
              }`}
            >
              {task.description}
            </p>
          )}
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-neutral-400" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
              <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p className="text-xs text-neutral-500 font-medium">
              {new Date(task.created_at).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 flex-shrink-0">
          {onEdit && (
            <button
              onClick={() => onEdit(task)}
              className="p-2.5 text-neutral-600 hover:text-primary-600 hover:bg-primary-50 rounded-xl transition-all duration-200 transform hover:scale-110"
              aria-label={`Edit "${task.title}"`}
            >
              <svg
                className="w-5 h-5"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </button>
          )}
          {onDelete && (
            <button
              onClick={() => onDelete(task)}
              className="p-2.5 text-neutral-600 hover:text-error-600 hover:bg-error-50 rounded-xl transition-all duration-200 transform hover:scale-110"
              aria-label={`Delete "${task.title}"`}
            >
              <svg
                className="w-5 h-5"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// Memoize component to prevent unnecessary re-renders
export default memo(TaskItem, (prevProps, nextProps) => {
  // Only re-render if task data or callbacks change
  return (
    prevProps.task.id === nextProps.task.id &&
    prevProps.task.title === nextProps.task.title &&
    prevProps.task.description === nextProps.task.description &&
    prevProps.task.is_completed === nextProps.task.is_completed &&
    prevProps.task.updated_at === nextProps.task.updated_at
  );
});
