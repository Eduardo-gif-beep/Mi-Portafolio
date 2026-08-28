import Projects from "./components/Projects"
import Hero from "./components/Hero"
import Navbar from "./components/Navbar"
import About from "./components/About"
import Skills from "./components/Skills"
import Contact from "./components/Contact"
import Footer from "./components/Footer"


function App() {
  return (
    <main>
      <Navbar/>
      <Hero />
      <Projects />
      <About/>
      <Skills/>
      <Contact/>
      <Footer/>
    </main>
  )
}

export default App