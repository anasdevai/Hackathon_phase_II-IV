/**
 * ChatInterface Component
 *
 * Modern chat container with gradient header, smooth animations, and professional styling
 */

"use client";

import { useChat } from "@/lib/hooks/useChat";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { useRef, useEffect, useState } from "react";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import TypingIndicator from "./TypingIndicator";
import EmptyChat from "./EmptyChat";

export default function ChatInterface() {
  const {
    messages,
    conversationId,
    isLoading,
    error,
    sendMessage,
    startNewConversation,
    clearError,
  } = useChat();

  const { logout } = useAuth();
  const router = useRouter();

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const [shouldAutoScroll, setShouldAutoScroll] = useState(true);

  // Detect user scroll position
  const handleScroll = () => {
    if (!messagesContainerRef.current) return;

    const { scrollTop, scrollHeight, clientHeight } =
      messagesContainerRef.current;
    const isNearBottom = scrollHeight - scrollTop - clientHeight < 100;

    setShouldAutoScroll(isNearBottom);
  };

  // Smart auto-scroll: scroll to bottom only when user is near bottom
  useEffect(() => {
    if (shouldAutoScroll) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, shouldAutoScroll]);

  return (
    <div className="flex flex-col h-screen max-w-5xl mx-auto bg-neutral-50">
      {/* Header with Gradient */}
      <header
        className="bg-gradient-to-r from-primary-600 to-secondary-600 border-b border-primary-700 px-6 py-4 shadow-lg"
        role="banner"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 backdrop-blur-xl rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                <path d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">
                AI Task Assistant
              </h1>
              <p
                className="text-sm text-white/80"
                role="status"
                aria-live="polite"
              >
                {conversationId
                  ? `Conversation #${conversationId}`
                  : "New conversation"}
              </p>
            </div>
          </div>
          <nav className="flex items-center gap-2" aria-label="Chat navigation">
            <button
              onClick={() => router.push("/dashboard")}
              className="px-4 py-2 text-sm font-semibold text-white bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all duration-200"
              aria-label="Switch to list view"
            >
              <svg className="w-5 h-5 inline mr-1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              List View
            </button>
            <button
              onClick={startNewConversation}
              className="px-4 py-2 text-sm font-semibold text-white bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all duration-200"
              aria-label="Start new conversation"
            >
              <svg className="w-5 h-5 inline mr-1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                <path d="M12 4v16m8-8H4" />
              </svg>
              New Chat
            </button>
            <button
              onClick={logout}
              className="px-4 py-2 text-sm font-semibold text-white hover:bg-white/10 rounded-xl transition-all duration-200"
              aria-label="Logout"
            >
              Logout
            </button>
          </nav>
        </div>
      </header>

      {/* Messages Area */}
      <div
        ref={messagesContainerRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto px-6 py-8"
        role="main"
        aria-label="Chat messages"
      >
        {messages.length === 0 ? (
          <EmptyChat onSendMessage={sendMessage} />
        ) : (
          <div
            className="space-y-6"
            role="log"
            aria-live="polite"
            aria-atomic="false"
          >
            {messages.map((message, index) => (
              <ChatMessage key={message.id || index} message={message} />
            ))}
            {isLoading && <TypingIndicator />}
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Error Display */}
      {error && (
        <div
          className="px-6 py-4 bg-error-50 border-t-2 border-error-500"
          role="alert"
          aria-live="assertive"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-error-600" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                <path d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-sm font-medium text-error-800">{error}</p>
            </div>
            <button
              onClick={clearError}
              className="text-sm font-semibold text-error-600 hover:text-error-700 transition-colors"
              aria-label="Dismiss error message"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* Input Area */}
      <div className="bg-white border-t border-neutral-200 px-6 py-5 shadow-lg">
        <ChatInput onSendMessage={sendMessage} disabled={isLoading} />
      </div>
    </div>
  );
}
