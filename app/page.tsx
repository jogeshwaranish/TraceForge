import MatrixBackground from '@/components/MatrixBackground'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import HowItWorks from '@/components/HowItWorks'
import Features from '@/components/Features'
import ChatDemo from '@/components/ChatDemo'
import Waitlist from '@/components/Waitlist'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <MatrixBackground />
      <Navbar />
      <main className="min-h-screen relative z-10">
        <Hero />
        <HowItWorks />
        <Features />
        <ChatDemo />
        <Waitlist />
        <Footer />
      </main>
    </>
  )
}

