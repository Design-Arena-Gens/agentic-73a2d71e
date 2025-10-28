'use client';

import { useState, useRef, useEffect } from 'react';
import { Send, Loader2, MessageSquare } from 'lucide-react';
import type { Message } from './DesignAgentPlatform';

interface ConversationalInputProps {
  messages: Message[];
  onSendMessage: (content: string) => void;
}

export default function ConversationalInput({
  messages,
  onSendMessage,
}: ConversationalInputProps) {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const historyRef = useRef<HTMLDivElement>(null);

  const suggestions = [
    'Create a modern logo',
    'Design a product poster',
    'Generate a 3D model',
    'Make a brand package',
    'Create a price list',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    setIsLoading(true);
    onSendMessage(input);
    setInput('');

    setTimeout(() => {
      setIsLoading(false);
    }, 1500);
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInput(suggestion);
    inputRef.current?.focus();
  };

  useEffect(() => {
    if (historyRef.current) {
      historyRef.current.scrollTop = historyRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
      {/* Message History Toggle */}
      <div className="relative">
        {showHistory && (
          <div
            ref={historyRef}
            className="absolute bottom-full left-0 right-0 max-h-96 overflow-y-auto bg-white border-t border-gray-200 shadow-lg scrollbar-hide"
          >
            <div className="p-4 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${
                    message.role === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg px-4 py-2 ${
                      message.role === 'user'
                        ? 'bg-primary text-white'
                        : 'bg-gray-100 text-gray-900'
                    }`}
                  >
                    <p className="text-sm">{message.content}</p>
                    <p className="text-xs opacity-70 mt-1">
                      {message.timestamp.toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Suggestions */}
      {!showHistory && input.length === 0 && (
        <div className="px-4 py-2 border-b border-gray-200">
          <div className="flex gap-2 flex-wrap">
            {suggestions.map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => handleSuggestionClick(suggestion)}
                className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-full text-xs text-gray-700 transition-colors"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="p-4">
        <div className="flex items-end gap-2">
          <button
            type="button"
            onClick={() => setShowHistory(!showHistory)}
            className="p-3 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
            aria-label="Toggle message history"
          >
            <MessageSquare size={20} className="text-gray-600" />
          </button>

          <div className="flex-1 relative">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Describe what you want to create..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              disabled={isLoading}
              aria-label="Message input"
            />
          </div>

          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2 flex-shrink-0"
            aria-label="Send message"
          >
            {isLoading ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                <span className="hidden sm:inline">Generating...</span>
              </>
            ) : (
              <>
                <Send size={20} />
                <span className="hidden sm:inline">Send</span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* Keyboard Shortcut Hint */}
      <div className="px-4 pb-2 text-xs text-gray-500 text-center">
        Press <kbd className="px-1.5 py-0.5 bg-gray-100 rounded">Enter</kbd> to send
      </div>
    </div>
  );
}
