import './App.css'
import { About } from './pages/about/About'
import Design from './pages/design/Design'
import Header from './pages/hero/Header'
import Navbar from './pages/nav/Navbar'
import Card from './pages/card/Card'
import { Footer } from './pages/footer/Footer'


function App() {
  
  return (
    <>
    <Navbar />
      <Header />
      <main>
        <About />
        <Design />
        <Card />
      </main>
      <Footer />
    </>
  )
}

export default App
