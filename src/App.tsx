import Projects from "./components/Projects"
import Hero from "./components/Hero"
import Navbar from "./components/Navbar"
import About from "./components/About"

function App() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar/>
      <Hero />
      <Projects />
      <About/>
    </main>
  )
}

export default App