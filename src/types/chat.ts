export interface Message {
  id: number
  type: 'user' | 'bot'
  content: string
  sql?: string
  data?: any[]
  chartUrl?: string
  tableUrl?: string
  followups?: string[]
  timestamp: Date
}

export interface ChatResponse {
  sql: string
  rows: number
  data: any[]
  chart_url?: string
  table_url?: string
  followups: string[]
  explanation: string
}
