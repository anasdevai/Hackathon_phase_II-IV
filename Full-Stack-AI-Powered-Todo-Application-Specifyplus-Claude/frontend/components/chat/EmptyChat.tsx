/**
 * EmptyChat Component
 *
 * Modern empty state with gradient cards and interactive suggestion buttons
 */

"use client";

import { EmptyChatProps } from "@/types/chat";

const suggestions = [
  "Add a task to buy groceries",
  "Show me my tasks",
  "Mark task 1 as complete",
  "Create a task to call mom",
  "What tasks do I have?",
];

export default function EmptyChat({ onSendMessage }: EmptyChatProps) {
  return (
    <div className="flex flex-col items-center justify-center h-full space-y-8 py-12">
      {/* Welcome Message */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-3xl shadow-xl mb-4 animate-pulse">
          <svg className="w-10 h-10 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
            <path d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        </div>
        <h2 className="text-3xl font-bold text-neutral-900">
          Welcome to AI Task Assistant
        </h2>
        <p className="text-neutral-600 max-w-md leading-relaxed">
          Manage your tasks naturally through conversation. Ask me to add, view,
          update, or complete tasks.
        </p>
      </div>

      {/* Feature Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl w-full">
        <div className="bg-gradient-to-br from-primary-50 to-primary-100 border-2 border-primary-200 rounded-2xl p-6 text-center hover:scale-105 transition-transform duration-200 shadow-md">
          <div className="text-4xl mb-3">➕</div>
          <h3 className="font-bold text-neutral-900 mb-2">Add Tasks</h3>
          <p className="text-sm text-neutral-600">
            Create tasks with natural language
          </p>
        </div>
        <div className="bg-gradient-to-br from-secondary-50 to-secondary-100 border-2 border-secondary-200 rounded-2xl p-6 text-center hover:scale-105 transition-transform duration-200 shadow-md">
          <div className="text-4xl mb-3">📋</div>
          <h3 className="font-bold text-neutral-900 mb-2">View Tasks</h3>
          <p className="text-sm text-neutral-600">
            See all your tasks at a glance
          </p>
        </div>
        <div className="bg-gradient-to-br from-accent-50 to-accent-100 border-2 border-accent-200 rounded-2xl p-6 text-center hover:scale-105 transition-transform duration-200 shadow-md">
          <div className="text-4xl mb-3">✅</div>
          <h3 className="font-bold text-neutral-900 mb-2">Complete Tasks</h3>
          <p className="text-sm text-neutral-600">Mark tasks as done easily</p>
        </div>
      </div>

      {/* Suggestion Buttons */}
      <div className="space-y-3 w-full max-w-md">
        <p className="text-sm font-semibold text-neutral-700 text-center mb-4">
          Try one of these:
        </p>
        <div className="space-y-2">
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => onSendMessage(suggestion)}
              className="w-full px-5 py-3.5 text-left text-sm text-neutral-700 bg-white border-2 border-neutral-200 rounded-xl hover:border-primary-300 hover:bg-primary-50 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-200 shadow-sm hover:shadow-md transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <span className="font-medium">{suggestion}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
