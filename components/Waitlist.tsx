'use client'

import { useState } from 'react'
import { Mail, CheckCircle2, Loader2, Shield, Lock } from 'lucide-react'

export default function Waitlist() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))

    // For now, just show success
    setStatus('success')
    setMessage('Access granted. Transmission received.')
    setEmail('')

    // Reset after 5 seconds
    setTimeout(() => {
      setStatus('idle')
      setMessage('')
    }, 5000)
  }

  return (
    <section className="py-24 bg-black relative overflow-hidden" id="waitlist">
      {/* Grid background */}
      <div className="absolute inset-0 matrix-grid opacity-10" />
      
      <div className="section-container relative z-10">
        <div className="max-w-3xl mx-auto">
          <div className="bg-matrix-gray rounded-lg p-12 text-center border-2 border-matrix-green/40 shadow-2xl shadow-matrix-green/20 relative overflow-hidden">
            {/* Animated corner accents */}
            <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-matrix-green opacity-50" />
            <div className="absolute top-0 right-0 w-20 h-20 border-t-2 border-r-2 border-matrix-green opacity-50" />
            <div className="absolute bottom-0 left-0 w-20 h-20 border-b-2 border-l-2 border-matrix-green opacity-50" />
            <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-matrix-green opacity-50" />

            <div className="relative z-10">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-black rounded-full border border-matrix-green/30 mb-6">
                <Shield className="w-4 h-4 text-matrix-green" />
                <span className="text-matrix-green font-mono text-sm">EARLY ACCESS PROGRAM</span>
              </div>

              <h2 className="text-4xl sm:text-5xl font-bold mb-4 font-mono text-gray-100">
                Join the <span className="neon-text">Waitlist</span>
              </h2>
              <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto font-light">
                Be among the first to experience <span className="text-matrix-green font-mono">source-grounded</span> documentation. 
                Get early access and exclusive updates.
              </p>

              {status === 'success' ? (
                <div className="flex flex-col items-center gap-4 py-8 animate-fade-in">
                  <CheckCircle2 className="w-16 h-16 text-matrix-green animate-pulse" />
                  <p className="text-2xl font-mono text-matrix-green">{message}</p>
                  <p className="text-gray-500 font-mono text-sm">Check your inbox for confirmation.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="max-w-md mx-auto">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="flex-1 relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your@email.com"
                        required
                        className="w-full pl-12 pr-4 py-4 rounded-lg bg-black text-gray-100 placeholder-gray-600 border-2 border-matrix-green/30 focus:border-matrix-green focus:outline-none transition-all font-mono"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="px-8 py-4 bg-matrix-green text-black rounded-lg font-bold hover:bg-primary-400 transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 whitespace-nowrap shadow-lg shadow-matrix-green/30 font-mono"
                    >
                      {status === 'loading' ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          SENDING...
                        </>
                      ) : (
                        <>
                          <Lock className="w-5 h-5" />
                          SECURE ACCESS
                        </>
                      )}
                    </button>
                  </div>
                  {status === 'error' && (
                    <p className="mt-3 text-red-400 font-mono text-sm">{message}</p>
                  )}
                </form>
              )}

              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-6 text-gray-500 font-mono text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-matrix-green" />
                  <span>No credit card required</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-matrix-green" />
                  <span>Free for early adopters</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-matrix-green" />
                  <span>256-bit encrypted</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
