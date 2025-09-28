import { HeroSection } from "@/components/hero-section"
import { BenefitsSection } from "@/components/benefits-section"
import { ComparisonSection } from "@/components/comparison-section"
import { IllustrationSection } from "@/components/illustration-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { RecoverySection } from "@/components/recovery-section"
import { ClaimFormSection } from "@/components/claim-form-section"
import { InsurersSection } from "@/components/insurers-section"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <BenefitsSection />
      <ComparisonSection />
      <IllustrationSection />
      <RecoverySection />
      <TestimonialsSection />
      <ClaimFormSection />
      <InsurersSection />
      <Footer />
    </main>
  )
}
