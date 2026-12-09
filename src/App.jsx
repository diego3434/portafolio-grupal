import Navbar from "./components/header/Header"
import { Hero } from "./components/hero/Hero"
import About from "./components/about/About"
import Footer from "./components/footer/Footer"

const App = () => {
  return (
    <>
      <Navbar>
        <Hero />
      </Navbar>
      <About />
      <Footer />
    </>
  )
}

export default App