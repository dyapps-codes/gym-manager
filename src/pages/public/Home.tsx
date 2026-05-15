import { Header } from "@/components/landing/Header"
import { Hero } from "@/components/landing/Hero"
import { Marquee } from "@/components/landing/Marquee"
import { Plans } from "@/components/landing/Plans"
import { Classes } from "@/components/landing/Classes"
import { Trainers } from "@/components/landing/Trainers"
import { Testimonials } from "@/components/landing/Testimonials"
import { FAQ } from "@/components/landing/FAQ"
import { CTA } from "@/components/landing/CTA"
import { Footer } from "@/components/landing/Footer"

export function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Plans />
        <Classes />
        <Trainers />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}
