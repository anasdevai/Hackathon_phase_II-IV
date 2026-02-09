/**
 * ChatInput Component
 *
 * Modern message input with gradient send button and smooth animations
 */

"use client";

import {
  useState,
  useRef,
  useEffect,
  KeyboardEvent,
  ChangeEvent,
  ClipboardEvent,
} from "react";
import { ChatInputProps, MAX_MESSAGE_LENGTH } from "@/types/chat";

export default function ChatInput({ onSendMessage, disabled }: ChatInputProps) {
  const [message, setMessage] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea based on content
  useEffect(() => {
    if (textareaRef.current) {
      // Reset height to auto to get the correct scrollHeight
      textareaRef.current.style.height = "auto";
      // Set height to scrollHeight, but cap at 150px
      const newHeight = Math.min(textareaRef.current.scrollHeight, 150);
      textareaRef.current.style.height = `${newHeight}px`;
    }
  }, [message]);

  const handleSend = () => {
    if (message.trim() && !disabled) {
      onSendMessage(message);
      setMessage("");
      // Auto-focus after sending message
      setTimeout(() => {
        textareaRef.current?.focus();
      }, 0);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    // Enter sends message, Shift+Enter creates new line
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    if (value.length <= MAX_MESSAGE_LENGTH) {
      setMessage(value);
    }
  };

  // Handle paste events to respect character limit
  const handlePaste = (e: ClipboardEvent<HTMLTextAreaElement>) => {
    const pastedText = e.clipboardData.getData("text");
    const currentText = message;
    const selectionStart = textareaRef.current?.selectionStart || 0;
    const selectionEnd = textareaRef.current?.selectionEnd || 0;

    // Calculate the new text after paste
    const newText =
      currentText.substring(0, selectionStart) +
      pastedText +
      currentText.substring(selectionEnd);

    // If pasted text would exceed limit, truncate it
    if (newText.length > MAX_MESSAGE_LENGTH) {
      e.preventDefault();
      const availableSpace =
        MAX_MESSAGE_LENGTH -
        (currentText.length - (selectionEnd - selectionStart));
      const truncatedPaste = pastedText.substring(0, availableSpace);
      const finalText =
        currentText.substring(0, selectionStart) +
        truncatedPaste +
        currentText.substring(selectionEnd);
      setMessage(finalText);
    }
  };

  const remainingChars = MAX_MESSAGE_LENGTH - message.length;
  const isNearLimit = remainingChars < 100;

  return (
    <div className="space-y-2">
      {/* Textarea Container */}
      <div className="relative">
        <textarea
          ref={textareaRef}
          value={message}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onPaste={handlePaste}
          disabled={disabled}
          placeholder="Type your message..."
          rows={1}
          aria-label="Message input"
          aria-describedby="input-helper-text"
          className="w-full px-5 py-4 pr-28 border-2 border-neutral-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 resize-none disabled:bg-neutral-100 disabled:cursor-not-allowed transition-all duration-200 hover:border-neutral-300"
          style={{
            minHeight: "56px",
            maxHeight: "150px",
          }}
        />

        {/* Send Button with Gradient */}
        <button
          onClick={handleSend}
          disabled={disabled || !message.trim()}
          aria-label="Send message"
          className="absolute right-2 bottom-2 px-5 py-2.5 bg-gradient-to-r from-primary-600 to-secondary-600 text-white text-sm font-semibold rounded-xl hover:from-primary-700 hover:to-secondary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:from-neutral-300 disabled:to-neutral-400 disabled:cursor-not-allowed transition-all duration-200 shadow-md hover:shadow-lg transform active:scale-95"
        >
          <svg className="w-5 h-5" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
            <path d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
        </button>
      </div>

      {/* Helper Text and Character Counter */}
      <div
        id="input-helper-text"
        className="flex items-center justify-between text-xs text-neutral-500 px-1"
      >
        <span className="flex items-center gap-1">
          <kbd className="px-2 py-0.5 bg-neutral-100 border border-neutral-300 rounded text-xs font-mono">Enter</kbd>
          <span>to send</span>
          <span className="text-neutral-400">•</span>
          <kbd className="px-2 py-0.5 bg-neutral-100 border border-neutral-300 rounded text-xs font-mono">Shift+Enter</kbd>
          <span>for new line</span>
        </span>
        {isNearLimit && (
          <span
            className={`font-medium ${remainingChars < 50 ? "text-error-600" : "text-warning-600"}`}
            role="status"
            aria-live="polite"
          >
            {remainingChars} left
          </span>
        )}
      </div>
    </div>
  );
}
