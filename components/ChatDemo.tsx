'use client'

import { useState } from 'react'
import { Send, Terminal, ExternalLink } from 'lucide-react'

type Message = {
  role: 'user' | 'assistant'
  content: string
  sources?: { commit: string; pr?: string }[]
}

const sampleQuestions = [
  "How does authentication work?",
  "What changed in the last release?",
  "Who implemented the payment system?",
]

export default function ChatDemo() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: 'TraceForge Terminal v1.0.0 initialized.\nReady to analyze Git history. Enter query...',
    },
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)

  const mockResponses: Record<string, { content: string; sources: { commit: string; pr?: string }[] }> = {
    "how does authentication work?": {
      content: "ANALYSIS COMPLETE:\n\nAuthentication system uses JWT tokens with refresh token rotation. Users authenticate via /api/auth/login endpoint, which validates credentials against database and returns access + refresh tokens.\n\nACCESS_TOKEN: expires 15min\nREFRESH_TOKEN: expires 7days\n\nSecurity level: HIGH",
      sources: [
        { commit: "a3f5d2b", pr: "#142" },
        { commit: "8c9e1f4", pr: "#156" },
      ],
    },
    "what changed in the last release?": {
      content: "RELEASE SCAN: v2.1.0\n\n[+] Added dark mode support\n[+] Improved search performance 3x\n[!] Fixed critical bug in file upload\n[+] Added webhook support for real-time updates\n\nCOMMITS: 47 | CONTRIBUTORS: 8",
      sources: [
        { commit: "f7a9c3d", pr: "#201" },
        { commit: "2b5e8a1", pr: "#198" },
      ],
    },
    "who implemented the payment system?": {
      content: "CONTRIBUTOR ANALYSIS:\n\nPrimary: @sarah-dev\nCommits: 12\nIntegration: Stripe\n\nFeatures:\n- Payment processing\n- Webhook handling\n- Multi-currency support\n\nStatus: PRODUCTION",
      sources: [
        { commit: "9d4f6e2", pr: "#173" },
        { commit: "c1a8b5f", pr: "#180" },
      ],
    },
  }

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage: Message = { role: 'user', content: input }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsTyping(true)

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1200))

    const normalizedInput = input.toLowerCase().trim()
    const response = mockResponses[normalizedInput] || {
      content: "QUERY RECEIVED.\n\nAnalyzing Git history...\nThis is a demo environment. Sign up for early access to trace your actual repositories with cryptographic verification.",
      sources: [{ commit: "demo12a" }],
    }

    setMessages(prev => [...prev, {
      role: 'assistant',
      content: response.content,
      sources: response.sources,
    }])
    setIsTyping(false)
  }

  return (
    <section className="py-24 bg-matrix-black relative overflow-hidden" id="demo">
      {/* Grid background */}
      <div className="absolute inset-0 matrix-grid opacity-10" />
      
      <div className="section-container relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-block mb-4">
              <span className="text-matrix-green font-mono text-sm">[DEMO]</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold mb-4 font-mono text-gray-100">
              <span className="neon-text">Try</span> The Terminal
            </h2>
            <p className="text-xl text-gray-400 font-light">
              Experience how TraceForge queries your codebase history
            </p>
          </div>

          {/* Terminal Interface */}
          <div className="bg-black rounded-lg shadow-2xl border-2 border-matrix-green/40 overflow-hidden">
            {/* Terminal Header */}
            <div className="bg-matrix-gray px-6 py-3 flex items-center justify-between border-b border-matrix-green/30">
              <div className="flex items-center gap-3">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <Terminal className="w-4 h-4 text-matrix-green" />
                <span className="text-matrix-green font-mono text-sm">traceforge@terminal:~$</span>
              </div>
              <div className="text-matrix-green/50 font-mono text-xs">
                [SECURE CONNECTION]
              </div>
            </div>

            {/* Messages */}
            <div className="h-96 overflow-y-auto p-6 space-y-4 bg-black font-mono text-sm">
              {messages.map((message, index) => (
                <div key={index} className="space-y-2">
                  {message.role === 'user' ? (
                    <div className="flex gap-2">
                      <span className="text-matrix-green">{'>'}</span>
                      <span className="text-gray-300">{message.content}</span>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div className="text-matrix-green whitespace-pre-line">{message.content}</div>
                      
                      {/* Sources */}
                      {message.sources && message.sources.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-2 pl-4">
                          <span className="text-gray-500">Sources:</span>
                          {message.sources.map((source, idx) => (
                            <span
                              key={idx}
                              className="inline-flex items-center gap-1 text-xs border border-matrix-green/30 rounded px-2 py-1 text-matrix-green hover:border-matrix-green hover:bg-matrix-green/10 cursor-pointer transition-colors"
                            >
                              <ExternalLink className="w-3 h-3" />
                              {source.pr ? `${source.pr}` : source.commit}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-2 text-matrix-green">
                  <span>{'>'}</span>
                  <span className="flex gap-1">
                    Analyzing
                    <span className="animate-pulse">.</span>
                    <span className="animate-pulse" style={{ animationDelay: '0.2s' }}>.</span>
                    <span className="animate-pulse" style={{ animationDelay: '0.4s' }}>.</span>
                  </span>
                </div>
              )}
            </div>

            {/* Sample Questions */}
            <div className="px-6 py-3 bg-matrix-gray/50 border-t border-matrix-green/20">
              <div className="flex flex-wrap gap-2 items-center">
                <span className="text-xs text-gray-500 font-mono">Quick queries:</span>
                {sampleQuestions.map((question, index) => (
                  <button
                    key={index}
                    onClick={() => setInput(question)}
                    className="text-xs bg-black/50 border border-matrix-green/30 rounded px-3 py-1 hover:border-matrix-green hover:bg-matrix-green/10 transition-colors text-matrix-green font-mono"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>

            {/* Input */}
            <div className="p-4 bg-black border-t border-matrix-green/30">
              <div className="flex gap-3 items-center">
                <span className="text-matrix-green font-mono">$</span>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="trace query --history"
                  className="flex-1 bg-transparent border-b border-matrix-green/30 focus:border-matrix-green px-2 py-2 text-gray-300 placeholder-gray-600 focus:outline-none transition-colors font-mono"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || isTyping}
                  className="px-4 py-2 bg-matrix-green text-black rounded hover:bg-primary-400 disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors flex items-center gap-2 font-bold"
                >
                  <Send className="w-4 h-4" />
                  EXEC
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
