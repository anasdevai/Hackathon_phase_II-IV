/**
 * TypingIndicator Component
 *
 * Modern loading indicator with gradient animated dots
 */

"use client";

import { TypingIndicatorProps } from "@/types/chat";

export default function TypingIndicator({
  text = "AI is thinking...",
}: TypingIndicatorProps) {
  return (
    <div className="flex justify-start animate-in slide-in-from-bottom-2 duration-300">
      <div className="max-w-full sm:max-w-[85%] md:max-w-[75%] lg:max-w-[70%] bg-white border border-neutral-200 rounded-2xl px-5 py-4 shadow-md">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-6 h-6 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
              <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <span className="text-xs font-semibold text-neutral-600">AI Assistant</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-neutral-600">{text}</span>
          <div className="flex space-x-1">
            <div
              className="w-2 h-2 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full animate-bounce"
              style={{ animationDelay: "0ms" }}
            ></div>
            <div
              className="w-2 h-2 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full animate-bounce"
              style={{ animationDelay: "150ms" }}
            ></div>
            <div
              className="w-2 h-2 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full animate-bounce"
              style={{ animationDelay: "300ms" }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
}
