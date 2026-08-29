import { useState } from "react"
import Hero from "./components/Hero"
import CodeEditor from "./components/CodeEditor"
import Footer from "./components/Footer"
import Navbar from "./components/Navbar"
import type { FileName } from "./types"

function App() {
  const [selectedFile, setSelectedFile] =
    useState<FileName>("About.tsx")

  return (
    <>
    <Navbar/>
      <Hero
        selectedFile={selectedFile}
        setSelectedFile={setSelectedFile}
      />

      <CodeEditor
        selectedFile={selectedFile}
        setSelectedFile={setSelectedFile}
      />
      <Footer/>
    </>
  )
}

export default App