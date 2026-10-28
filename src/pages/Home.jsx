import Navbar from '../components/Navbar/Navbar'
import Hero from '../components/Hero/Hero'
import ButtonsSection from '../components/ButtonsSection/ButtonsSection'
import Footer from '../components/Footer/Footer'
import Parceiros from '../../components/Parceiros/Parceiros'

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <ButtonsSection />
      <Parceiros />
      <Footer />
    </>
  )
}

export default Home