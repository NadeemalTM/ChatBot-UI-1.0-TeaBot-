'use client'

import { useState, useRef, useEffect } from 'react'
import { Leaf } from 'lucide-react'
import ChatInterface from '@/components/ChatInterface'

export default function Home() {
  return (
    <main className="flex-1 flex flex-col min-h-0">
      <div className="container mx-auto px-4 py-4 flex-1 flex flex-col min-h-0">
        {/* Header - Centered */}
        <div className="flex flex-col items-center mb-4">
          <div className="flex items-center justify-center space-x-3">
            {/* Square Logo */}
            <div className="w-16 h-16 flex items-center justify-center">
              <img src="/logo.png" alt="TeaBot Logo" className="w-14 h-14 object-contain" />
            </div>
            <div className="text-center">
          <h1 className="text-3xl font-bold text-tea-text-primary flex items-center font-serif">
            TeaBot <Leaf className="w-5 h-5 ml-2 text-tea-green" />
          </h1>
              
            </div>
            
          </div>
          <p className="text-tea-text-muted text-xs">
                AI-Powered Tea Data Management System
              </p>
          
        </div>
        
        {/* Chat Interface - Takes remaining space */}
        <div className="flex-1 min-h-0">
          <ChatInterface />
        </div>
        
        {/* Footer - More compact */}
        <div className="text-center mt-4 text-tea-text-muted text-xs">
          <p>Powered by AI • Real-time Tea Export Data Analytics • v 1.0.0</p>
        </div>
      </div>
    </main>
  )
}
