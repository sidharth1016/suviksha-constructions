import Hero from '../components/sections/Hero.jsx'
import ServicesOverview from '../components/sections/ServicesOverview.jsx'
import FeaturedProjects from '../components/sections/FeaturedProjects.jsx'
import ContactCTA from '../components/sections/ContactCTA.jsx'

function Home() {
  return (
    <>
      <Hero />
      <ServicesOverview />
      <FeaturedProjects />
      <ContactCTA />
    </>
  )
}

export default Home
