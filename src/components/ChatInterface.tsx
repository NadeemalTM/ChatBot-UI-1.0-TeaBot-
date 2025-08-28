'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Loader2 } from 'lucide-react'
import ChatMessage from './ChatMessage'
import type { Message, ChatResponse } from '@/types/chat'

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now(),
      type: 'user',
      content: input.trim(),
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    try {
      const response = await fetch(`http://127.0.0.1:8000/chat-sql/?query=${encodeURIComponent(input.trim())}`, {
        method: 'POST',
      })

      if (!response.ok) {
        throw new Error('Failed to get response from server')
      }

      const data: ChatResponse = await response.json()

      const botMessage: Message = {
        id: Date.now() + 1,
        type: 'bot',
        content: data.explanation,
        sql: data.sql,
        data: data.data,
        chartUrl: data.chart_url,
        followups: data.followups,
        timestamp: new Date()
      }

      setMessages(prev => [...prev, botMessage])
    } catch (error) {
      const errorMessage: Message = {
        id: Date.now() + 1,
        type: 'bot',
        content: 'Sorry, I encountered an error processing your request. Please try again.',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleFollowupClick = (followup: string) => {
    setInput(followup)
  }

  return (
    <div className="flex flex-col h-full bg-tea-green-800 rounded-lg border border-tea-border shadow-xl relative overflow-hidden">
      {/* Background image with subtle opacity */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-50"
        style={{ backgroundImage: `url('/src/components/back.png')` }}
      />
      {/* Content overlay */}
      <div className="relative z-10 flex flex-col h-full">
        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          <AnimatePresence>
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <ChatMessage 
                  message={message} 
                  onFollowupClick={handleFollowupClick}
                />
              </motion.div>
            ))}
          </AnimatePresence>
          
          {isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center space-x-3 p-4 bg-tea-green/10 border border-tea-border rounded-lg"
            >
              <Loader2 className="w-5 h-5 animate-spin text-tea-green" />
              <span className="text-tea-text-secondary">Analyzing tea data...</span>
            </motion.div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <form onSubmit={handleSubmit} className="p-4 border-t border-tea-border bg-tea-dark/50">
          <div className="flex space-x-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me about tea exports, trends, or data..."
              className="flex-1 px-4 py-3 bg-tea-darker border border-tea-border rounded-lg focus:outline-none focus:border-tea-green focus:ring-2 focus:ring-tea-green/20 text-tea-text-primary placeholder-tea-text-muted"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="px-4 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Send className="w-5 h-5" />
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
