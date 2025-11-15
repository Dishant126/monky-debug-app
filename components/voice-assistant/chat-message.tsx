'use client'

import { MessageCircle, Bot } from 'lucide-react'

interface ChatMessageProps {
  message: {
    id: string
    type: 'user' | 'assistant'
    content: string
    timestamp: Date
  }
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const isAssistant = message.type === 'assistant'

  return (
    <div
      className={`flex gap-3 animate-in fade-in-50 slide-in-from-bottom-2 ${
        isAssistant ? 'flex-start' : 'flex-end justify-end'
      }`}
    >
      {isAssistant && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center mt-1">
          <Bot className="w-4 h-4 text-white" strokeWidth={1.5} />
        </div>
      )}

      <div
        className={`max-w-md px-4 py-3 rounded-lg ${
          isAssistant
            ? 'bg-slate-800/50 border border-slate-700 text-slate-100'
            : 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white'
        }`}
      >
        <p className="text-sm leading-relaxed">{message.content}</p>
        <p
          className={`text-xs mt-2 ${
            isAssistant ? 'text-slate-500' : 'text-cyan-100/60'
          }`}
        >
          {message.timestamp.toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </p>
      </div>

      {!isAssistant && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center mt-1">
          <MessageCircle className="w-4 h-4 text-slate-300" strokeWidth={1.5} />
        </div>
      )}
    </div>
  )
}
