import Navbar from "@/components/Navbar"
import Hero from "@/components/Hero"
import SectionAbout from "@/components/SectionAbout"
import SectionServices from "@/components/SectionServices"
import SectionAdicionales from "@/components/SectionAdicionales"
import SectionCorporativos from "@/components/SectionCorporativos"
import SectionTestimonios from "@/components/SectionTestimonios"
import SectionCTA from "@/components/SectionCTA"
import SectionContacto from "@/components/SectionContacto"
import Footer from "@/components/Footer"
import FloatingButtons from "@/components/FloatingButtons"

export default function Home() {
  return (
    <>
      <Navbar />
      <FloatingButtons />
      <main>
        <Hero />
        <SectionAbout />
        <SectionServices />
        <SectionAdicionales />
        <SectionCorporativos />
        <SectionTestimonios />
        <SectionCTA />
        <SectionContacto />
      </main>
      <Footer />
    </>
  )
}
