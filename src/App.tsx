import Navbar from './components/Navbar'
import Hero from './components/Hero'
import WhatIDo from './components/WhatIDo'
import HowIWork from './components/HowIWork'
import Stats from './components/Stats'
import Services from './components/Services'
import Approach from './components/Approach'
import CTA from './components/CTA'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <WhatIDo />
        <HowIWork />
        <Stats />
        <Services />
        <Approach />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}

export default App
