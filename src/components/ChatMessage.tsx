'use client'

import { motion } from 'framer-motion'
import { Code, Table, BarChart3, Leaf } from 'lucide-react'
import type { Message } from '@/types/chat'

interface ChatMessageProps {
  message: Message
  onFollowupClick: (followup: string) => void
}

export default function ChatMessage({ message, onFollowupClick }: ChatMessageProps) {
  const isUser = message.type === 'user'

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[80%] rounded-lg p-4 ${
          isUser
            ? 'bg-tea-green-800 border border-tea-green text-white shadow-md'
            : 'bg-tea-darker border border-tea-border text-tea-text-primary'
        }`}
      >
        {/* Bot message icon */}
        {!isUser && (
          <div className="flex items-center mb-2">
            <Leaf className="w-4 h-4 mr-2 text-tea-green" />
            <span className="text-xs text-tea-text-muted">TeaBot AI</span>
          </div>
        )}

        {/* Message Content */}
        <div className="mb-3">
          <p className="text-sm">{message.content}</p>
        </div>

        {/* SQL Query */}
        {message.sql && (
          <div className="mb-3">
            <div className="flex items-center space-x-2 mb-2">
              <Code className="w-4 h-4 text-tea-green" />
              <span className="text-xs font-medium text-tea-text-secondary">SQL Query</span>
            </div>
            <pre className="bg-tea-dark p-3 rounded text-xs overflow-x-auto border border-tea-border text-tea-text-secondary">
              <code>{message.sql}</code>
            </pre>
          </div>
        )}

        {/* Data Table Preview */}
        {message.data && message.data.length > 0 && (
          <div className="mb-3">
            <div className="flex items-center space-x-2 mb-2">
              <Table className="w-4 h-4 text-tea-green" />
              <span className="text-xs font-medium text-tea-text-secondary">
                Data ({message.data.length} rows)
              </span>
            </div>
            <div className="bg-tea-dark p-3 rounded text-xs overflow-x-auto border border-tea-border">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-tea-border">
                    {Object.keys(message.data[0]).map((key) => (
                      <th key={key} className="text-left p-2 font-medium text-tea-text-secondary">
                        {key}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {message.data.slice(0, 3).map((row, index) => (
                    <tr key={index} className="border-b border-tea-border/30">
                      {Object.values(row).map((value, i) => (
                        <td key={i} className="p-2 text-tea-text-primary">
                          {String(value)}
                        </td>
                      ))}
                    </tr>
                  ))}
                  {message.data.length > 3 && (
                    <tr>
                      <td 
                        colSpan={Object.keys(message.data[0]).length}
                        className="p-2 text-center text-tea-text-muted"
                      >
                        ... and {message.data.length - 3} more rows
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Chart Preview */}
        {message.chartUrl && (
          <div className="mb-3">
            <div className="flex items-center space-x-2 mb-2">
              <BarChart3 className="w-4 h-4 text-tea-green" />
              <span className="text-xs font-medium text-tea-text-secondary">Chart</span>
            </div>
            <div className="bg-tea-dark p-3 rounded border border-tea-border">
              <iframe
                src={`http://127.0.0.1:8000${message.chartUrl}`}
                className="w-full h-64 border-none rounded"
                title="Data Visualization"
              />
            </div>
          </div>
        )}

        {/* Follow-up Questions */}
        {message.followups && message.followups.length > 0 && (
          <div className="mt-4">
            <p className="text-xs text-tea-text-muted mb-2">Follow-up questions:</p>
            <div className="flex flex-wrap gap-2">
              {message.followups.map((followup, index) => (
                <motion.button
                  key={index}
                  onClick={() => onFollowupClick(followup)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-3 py-1 bg-tea-green/20 border border-tea-green/30 rounded-full text-xs text-tea-green hover:bg-tea-green/30 transition-colors duration-200"
                >
                  {followup}
                </motion.button>
              ))}
            </div>
          </div>
        )}

        {/* Timestamp */}
        <div className="text-xs text-tea-text-muted mt-2">
          {message.timestamp.toLocaleTimeString()}
        </div>
      </div>
    </div>
  )
}
