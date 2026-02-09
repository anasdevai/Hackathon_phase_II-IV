/**
 * EmptyState Component
 *
 * Modern placeholder shown when user has no tasks with gradient styling
 */

interface EmptyStateProps {
  onAddTask?: () => void;
}

export default function EmptyState({ onAddTask }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-32 h-32 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-3xl flex items-center justify-center mb-6 shadow-lg">
        <svg
          className="w-16 h-16 text-primary-600"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      </div>
      <h3 className="text-2xl font-bold text-neutral-900 mb-3">No tasks yet</h3>
      <p className="text-neutral-600 mb-8 max-w-md leading-relaxed">
        Get started by creating your first task. Stay organized and track your progress with our intelligent task management system!
      </p>
      {onAddTask && (
        <button
          onClick={onAddTask}
          className="px-8 py-3.5 bg-gradient-to-r from-primary-600 to-secondary-600 text-white font-semibold rounded-xl hover:from-primary-700 hover:to-secondary-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95"
        >
          Create Your First Task
        </button>
      )}
    </div>
  );
}
