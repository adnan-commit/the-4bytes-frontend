import { motion } from 'framer-motion'
import HeroSection from '../components/landing/HeroSection'
import ProblemSection from '../components/landing/ProblemSection'
import MissionCentricSection from '../components/landing/MissionCentricSection'
import WorkflowSection from '../components/landing/WorkflowSection'
import FeaturesSection from '../components/landing/FeaturesSection'
import WhySentinelSection from '../components/landing/WhySentinelSection'
import CTASection from '../components/landing/CTASection'
import Footer from '../components/landing/Footer'
import Navbar from '../components/landing/Navbar'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-tactical-900 overflow-x-hidden">
      <div className="fixed inset-0 grid-overlay pointer-events-none opacity-30" />
      <div className="fixed inset-0 noise-overlay pointer-events-none" />
      
      <Navbar />
      
      <main>
        <HeroSection />
        <ProblemSection />
        <MissionCentricSection />
        <WorkflowSection />
        <FeaturesSection />
        <WhySentinelSection />
        <CTASection />
      </main>
      
      <Footer />
    </div>
  )
}
