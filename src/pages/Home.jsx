import Header from '../components/header/header'
import HeroSection from '../components/hero-section/hero-section'
import AudienceSection from '../components/Audience-section/audience-section'
import FeaturesSection from '../components/Features Section/feature'
import PropertiesShowcase from '../components/properties-showcase/properties'
import PartnersSection from '../components/partener-section/partener'
import PricingSection from '../components/pricing-section/pricing'
import TestimonialsSection from '../components/testimonial-section/testimonial'
import BlogSection from '../components/blog-section/blog'
import FAQSection from '../components/faq-section/faq'
import Footer from '../components/footer/footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      
      {/* Audience Section */}
      <AudienceSection />
      
      {/* Features Section */}
      <FeaturesSection />
      
      {/* Properties Showcase Section */}
      {/* <PropertiesShowcase /> */}
      
      {/* Partners Section */}
      <PartnersSection />
      
      {/* Pricing Section */}
      {/* <PricingSection /> */}
      
      {/* Testimonials Section */}
      <TestimonialsSection />
      
      {/* Blog Section */}
      <BlogSection />
      
      {/* FAQ Section */}
      {/* <FAQSection /> */}
      
      <Footer />
    </div>
  )
}
