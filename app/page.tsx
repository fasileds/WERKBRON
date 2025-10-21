import Header from "@/components/header"
import Hero from "@/components/hero"
import Services from "@/components/services"
import Results from "@/components/results"
import Approach from "@/components/approach"
import Contact from "@/components/contact"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="w-full">
      <Header />
      <Hero />
      <Services />
      <Results />
      <Approach />
      <Contact />
      <Footer />
    </main>
  )
}
