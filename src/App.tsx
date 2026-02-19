import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Highlights from './components/Highlights'
import About from './components/About'
import Menu from './components/Menu'
import Gallery from './components/Gallery'
import CafeSection from './components/CafeSection'
import Experience from './components/Experience'
import Testimonials from './components/Testimonials'
import Reservation from './components/Reservation'
import Footer from './components/Footer'
import CustomCursor from './components/CustomCursor'

function App() {
  return (
    <div className="grain-overlay">
      <Navbar />
      <main>
        <Hero />
        <Highlights />
        <About />
        <Menu />
        <Gallery />
        <CafeSection />
        <Experience />
        <Testimonials />
        <Reservation />
      </main>
      <CustomCursor />
      <Footer />
    </div>
  )
}

export default App
