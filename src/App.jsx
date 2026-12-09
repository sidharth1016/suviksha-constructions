import { useEffect, useState } from 'react'
import AppRoutes from './routes/AppRoutes.jsx'
import Navbar from './components/layout/Navbar.jsx'
import Footer from './components/layout/Footer.jsx'
import ScrollToTop from './components/common/ScrollToTop.jsx'
import BlurText from './components/common/BlurText.jsx'
import SkylineLoader from './components/common/SkylineLoader.jsx'
import { useAnimatedFavicon } from './hooks/useAnimatedFavicon.js'

function App() {
  const [loading, setLoading] = useState(true)
  useAnimatedFavicon()

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3000)
    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-8 bg-ink">
        <img src="/logo.png" alt="Suviksha Constructions & Developers" className="w-64 rounded-3xl" />
        <BlurText
          text="Welcome to Suviksha Constructions"
          delay={250}
          animateBy="words"
          direction="top"
          className="px-4 text-center font-display text-3xl font-semibold text-white md:text-5xl"
        />
        <SkylineLoader name="Suviksha Constructions" tagline="Building Excellence" />
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <AppRoutes />
      </main>
      <Footer />
    </div>
  )
}

export default App
