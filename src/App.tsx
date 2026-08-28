import Projects from "./components/Projects"
import Hero from "./components/Hero"
import Navbar from "./components/Navbar"

function App() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar/>
      <Hero />
      <Projects />
    </main>
  )
}

export default App