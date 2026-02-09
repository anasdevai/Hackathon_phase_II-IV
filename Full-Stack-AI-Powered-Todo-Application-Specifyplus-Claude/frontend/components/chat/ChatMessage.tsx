/**
 * ChatMessage Component
 *
 * Modern message display with gradient bubbles, smooth animations, and professional styling
 */

"use client";

import { memo } from "react";
import { ChatMessageProps } from "@/types/chat";
import { isUserMessage, isAssistantMessage, hasToolCalls } from "@/types/chat";
import { formatDistanceToNow, format, isToday, isYesterday } from "date-fns";
import ToolCallDisplay from "./ToolCallDisplay";

function ChatMessage({ message }: ChatMessageProps) {
  const isUser = isUserMessage(message);
  const isAssistant = isAssistantMessage(message);

  // Format timestamp with date-fns
  const formatTimestamp = (timestamp: string): string => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInMinutes = (now.getTime() - date.getTime()) / (1000 * 60);

    // Use relative time for recent messages (less than 1 hour)
    if (diffInMinutes < 60) {
      return formatDistanceToNow(date, { addSuffix: true });
    }

    // Use absolute time for older messages
    if (isToday(date)) {
      return format(date, "h:mm a"); // "2:30 PM"
    } else if (isYesterday(date)) {
      return `Yesterday ${format(date, "h:mm a")}`; // "Yesterday 2:30 PM"
    } else {
      return format(date, "MMM d, h:mm a"); // "Jan 14, 2:30 PM"
    }
  };

  return (
    <div
      className={`flex ${isUser ? "justify-end" : "justify-start"} animate-in slide-in-from-bottom-2 duration-300`}
      role="article"
      aria-label={`${isUser ? "User" : "Assistant"} message`}
    >
      <div
        className={`max-w-full sm:max-w-[85%] md:max-w-[75%] lg:max-w-[70%] rounded-2xl px-5 py-4 shadow-md transition-all duration-200 hover:shadow-lg ${
          isUser
            ? "bg-gradient-to-br from-primary-600 to-secondary-600 text-white"
            : "bg-white text-neutral-900 border border-neutral-200"
        }`}
      >
        {/* Avatar/Icon for assistant */}
        {isAssistant && (
          <div className="flex items-center gap-2 mb-2">
            <div className="w-6 h-6 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <span className="text-xs font-semibold text-neutral-600">AI Assistant</span>
          </div>
        )}

        {/* Message Content */}
        <div className={`whitespace-pre-wrap break-words leading-relaxed ${isUser ? 'text-white' : 'text-neutral-800'}`}>
          {message.content}
        </div>

        {/* Tool Calls Display (for assistant messages only) */}
        {isAssistant && hasToolCalls(message) && (
          <ToolCallDisplay toolCalls={message.tool_calls} />
        )}

        {/* Timestamp (if available) */}
        {message.created_at && (
          <div
            className={`text-xs mt-3 ${
              isUser ? "text-white/70" : "text-neutral-500"
            }`}
          >
            {formatTimestamp(message.created_at)}
          </div>
        )}
      </div>
    </div>
  );
}

export default memo(ChatMessage);
