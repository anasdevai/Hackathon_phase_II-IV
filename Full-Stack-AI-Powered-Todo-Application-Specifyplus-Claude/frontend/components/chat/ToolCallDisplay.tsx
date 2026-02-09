/**
 * ToolCallDisplay Component
 *
 * Modern display for tool call information with gradient accents
 */

"use client";

import {
  ToolCallDisplayProps,
  formatToolName,
  getToolIcon,
} from "@/types/chat";

export default function ToolCallDisplay({ toolCalls }: ToolCallDisplayProps) {
  if (!toolCalls || toolCalls.length === 0) {
    return null;
  }

  return (
    <div className="mt-4 pt-4 border-t border-neutral-200">
      <div className="text-xs font-bold text-neutral-600 uppercase tracking-wide mb-3">
        Actions Performed
      </div>

      <div className="space-y-2">
        {toolCalls.map((toolCall, index) => (
          <div
            key={index}
            className="bg-gradient-to-br from-neutral-50 to-neutral-100 rounded-xl p-4 border border-neutral-200 hover:border-primary-300 transition-colors duration-200"
          >
            {/* Tool Name with Icon */}
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xl" role="img" aria-label={toolCall.tool}>
                {getToolIcon(toolCall.tool)}
              </span>
              <span className="text-sm font-bold text-neutral-900">
                {formatToolName(toolCall.tool)}
              </span>
            </div>

            {/* Parameters Display */}
            {toolCall.params && Object.keys(toolCall.params).length > 0 && (
              <div className="mb-3">
                <div className="text-xs font-semibold text-neutral-600 mb-1.5">
                  Parameters:
                </div>
                <div className="text-xs text-neutral-700 bg-white rounded-lg px-3 py-2 border border-neutral-200">
                  {Object.entries(toolCall.params)
                    .filter(([key]) => key !== "user_id") // Hide user_id
                    .map(([key, value]) => (
                      <div key={key} className="flex gap-2 py-0.5">
                        <span className="font-semibold text-primary-700">{key}:</span>
                        <span className="text-neutral-800">{JSON.stringify(value)}</span>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {/* Result Summary */}
            {toolCall.result && Object.keys(toolCall.result).length > 0 && (
              <div>
                <div className="text-xs font-semibold text-neutral-600 mb-1.5">
                  Result:
                </div>
                <div className="text-xs text-neutral-700 bg-white rounded-lg px-3 py-2 border border-neutral-200">
                  {formatToolResult(toolCall.result)}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Format tool result for display
 */
function formatToolResult(result: Record<string, unknown>): string {
  // Handle common result patterns
  if (result.title) {
    return `Task: "${result.title}"`;
  }

  if (result.tasks && Array.isArray(result.tasks)) {
    return `Found ${result.tasks.length} task(s)`;
  }

  if (result.count !== undefined) {
    return `Count: ${result.count}`;
  }

  if (result.status) {
    return `Status: ${result.status}`;
  }

  if (result.id) {
    return `ID: ${result.id}`;
  }

  // Fallback: show all key-value pairs
  return Object.entries(result)
    .map(([key, value]) => `${key}: ${JSON.stringify(value)}`)
    .join(", ");
}
