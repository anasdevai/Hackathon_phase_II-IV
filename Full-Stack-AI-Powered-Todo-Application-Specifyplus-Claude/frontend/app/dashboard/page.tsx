/**
 * Dashboard Page
 *
 * Modern protected route with gradient header and professional task management interface
 */

'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useTasks } from '@/lib/hooks/useTasks';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import TaskList from '@/components/tasks/TaskList';
import EmptyState from '@/components/tasks/EmptyState';
import Modal from '@/components/ui/Modal';
import TaskForm from '@/components/tasks/TaskForm';
import DeleteConfirmModal from '@/components/tasks/DeleteConfirmModal';
import Button from '@/components/ui/Button';
import { Task } from '@/types/task';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function DashboardPage() {
  const { user, isAuthenticated, isLoading: authLoading, logout } = useAuth();
  const { tasks, isLoading: tasksLoading, error, toggleComplete, addTask, updateTask, removeTask } = useTasks();
  const router = useRouter();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [deletingTask, setDeletingTask] = useState<Task | null>(null);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [authLoading, isAuthenticated, router]);

  // Show loading state while checking auth
  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-50">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  // Don't render if not authenticated
  if (!isAuthenticated || !user) {
    return null;
  }

  // Handle create task
  const handleCreateTask = async (data: { title: string; description?: string }) => {
    await addTask(data);
    setIsCreateModalOpen(false);
  };

  // Handle edit task
  const handleEditTask = async (data: { title: string; description?: string }) => {
    if (!editingTask) return;
    await updateTask(editingTask.id, data);
    setEditingTask(null);
  };

  // Handle delete task
  const handleDeleteTask = async () => {
    if (!deletingTask) return;
    await removeTask(deletingTask.id);
    setDeletingTask(null);
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header with Gradient */}
      <header className="bg-gradient-to-r from-primary-600 to-secondary-600 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-xl rounded-xl flex items-center justify-center shadow-lg">
                <svg className="w-7 h-7 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                  <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">TaskFlow AI</h1>
                <p className="text-sm text-white/80">{user.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => router.push('/chat')}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl hover:bg-white/20 transition-all duration-200 flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                  <path d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
                Chat View
              </button>
              <Button onClick={() => setIsCreateModalOpen(true)} size="md">
                <svg className="w-5 h-5 mr-1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                  <path d="M12 4v16m8-8H4" />
                </svg>
                Add Task
              </Button>
              <button
                onClick={logout}
                className="px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 rounded-xl transition-all duration-200"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Error State */}
        {error && (
          <div className="mb-6 p-5 bg-error-50 border-2 border-error-200 rounded-2xl shadow-md">
            <div className="flex items-center gap-3">
              <svg className="w-6 h-6 text-error-600 flex-shrink-0" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                <path d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-error-800 font-medium">{error}</p>
            </div>
          </div>
        )}

        {/* Loading State */}
        {tasksLoading && (
          <div className="flex justify-center py-16">
            <LoadingSpinner size="lg" />
          </div>
        )}

        {/* Empty State */}
        {!tasksLoading && tasks.length === 0 && (
          <EmptyState onAddTask={() => setIsCreateModalOpen(true)} />
        )}

        {/* Task List */}
        {!tasksLoading && tasks.length > 0 && (
          <TaskList
            tasks={tasks}
            onToggleComplete={toggleComplete}
            onEdit={setEditingTask}
            onDelete={setDeletingTask}
          />
        )}
      </main>

      {/* Create Task Modal */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        title="Create New Task"
      >
        <TaskForm
          onSubmit={handleCreateTask}
          onCancel={() => setIsCreateModalOpen(false)}
        />
      </Modal>

      {/* Edit Task Modal */}
      <Modal
        isOpen={!!editingTask}
        onClose={() => setEditingTask(null)}
        title="Edit Task"
      >
        <TaskForm
          initialData={editingTask || undefined}
          onSubmit={handleEditTask}
          onCancel={() => setEditingTask(null)}
          isEditMode
        />
      </Modal>

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        task={deletingTask}
        isOpen={!!deletingTask}
        onConfirm={handleDeleteTask}
        onCancel={() => setDeletingTask(null)}
      />
    </div>
  );
}
