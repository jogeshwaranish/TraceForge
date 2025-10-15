'use client'

import { GitCommit, FileSearch, Sparkles, BookOpen } from 'lucide-react'

const steps = [
  {
    icon: GitCommit,
    title: 'Connect Repository',
    description: 'Link your Git repo and grant access to commit history and PR data via secure OAuth.',
    color: 'from-matrix-green to-primary-600',
    command: 'git clone <repo>',
  },
  {
    icon: FileSearch,
    title: 'Deep Analysis',
    description: 'AI scans commits, PRs, and code evolution to understand context and changes over time.',
    color: 'from-primary-600 to-emerald-500',
    command: 'trace analyze --deep',
  },
  {
    icon: Sparkles,
    title: 'Generate Docs',
    description: 'Creates comprehensive documentation with citations to specific commits and pull requests.',
    color: 'from-emerald-500 to-green-400',
    command: 'forge docs --source',
  },
  {
    icon: BookOpen,
    title: 'Auto-Update',
    description: 'Documentation syncs automatically with new commits, keeping everything current and accurate.',
    color: 'from-green-400 to-lime-500',
    command: 'watch --sync',
  },
]

export default function HowItWorks() {
  return (
    <section className="py-24 bg-matrix-black relative overflow-hidden" id="how-it-works">
      {/* Grid background */}
      <div className="absolute inset-0 matrix-grid opacity-10" />
      
      <div className="section-container relative z-10">
        <div className="text-center mb-16 animate-slide-up">
          <div className="inline-block mb-4">
            <span className="text-matrix-green font-mono text-sm">[PROTOCOL]</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 font-mono text-gray-100">
            How It <span className="neon-text">Works</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light">
            From <span className="text-matrix-green font-mono">git log</span> to production-ready documentation
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connecting line for desktop */}
          <div className="hidden lg:block absolute top-1/4 left-0 right-0 h-0.5 bg-gradient-to-r from-matrix-green/20 via-primary-500/40 to-matrix-green/20" />
          
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative bg-matrix-gray rounded-lg p-8 border border-matrix-green/20 hover:border-matrix-green/60 transition-all duration-300 hover:-translate-y-2 group"
            >
              {/* Step Number */}
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-black rounded-lg border-2 border-matrix-green flex items-center justify-center font-bold text-matrix-green font-mono shadow-lg shadow-matrix-green/20">
                {String(index + 1).padStart(2, '0')}
              </div>

              {/* Icon */}
              <div className={`w-16 h-16 rounded-lg bg-gradient-to-br ${step.color} flex items-center justify-center mb-6 shadow-lg shadow-matrix-green/30 group-hover:shadow-matrix-green/60 transition-shadow`}>
                <step.icon className="w-8 h-8 text-black" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold mb-3 text-gray-100 font-mono">{step.title}</h3>
              <p className="text-gray-400 leading-relaxed mb-4 font-light">{step.description}</p>
              
              {/* Terminal command */}
              <div className="mt-4 p-2 bg-black/50 rounded border border-matrix-green/20 font-mono text-xs text-matrix-green">
                <span className="text-gray-500">$</span> {step.command}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
