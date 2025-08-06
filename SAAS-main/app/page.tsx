"use client"

import Link from "next/link"
import { CodeRain } from "@/components/code-rain"
import { NavBar } from "@/components/nav-bar"
import { Footer } from "@/components/footer"
import { PoweredByBadge } from "@/components/powered-by-badge"
import { ExpertiseSection } from "@/components/expertise-section"
import { SpinningEarth } from "@/components/spinning-earth"
import { TypingHero } from "@/components/typing-hero"
import { PricingSection } from "@/components/pricing-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { FAQSection } from "@/components/faq-section"
import { motion } from "framer-motion"
import { Zap, ArrowRight, Star, Users, Award, TrendingUp } from "lucide-react"
import { ProfileDropdown } from "@/components/profile-dropdown"
import { ServicesViewportSection } from "@/components/services-viewport-section"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"

export default function Home() {
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <main className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Background layers */}
      <div className="fixed inset-0 z-0">
        {/* Spinning Earth */}
        <div className="opacity-10 dark:opacity-10">
          <SpinningEarth />
        </div>
        {/* Code rain */}
        <div className="opacity-5 dark:opacity-10">
          <CodeRain />
        </div>
      </div>

      {/* Hero Video - Full screen background */}
      <div className="fixed inset-0 z-[1] pointer-events-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          className={`absolute inset-0 w-full h-full object-cover ${
            mounted && theme === "dark" ? "opacity-25" : "opacity-15"
          }`}
          style={{
            filter:
              mounted && theme === "dark"
                ? "contrast(1.2) brightness(0.7) grayscale(100%)"
                : "contrast(1.1) brightness(0.8) grayscale(80%)",
          }}
        >
          <source
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Untitled%20video%20-%20Made%20with%20Clipchamp%20%283%29%20%281%29%20%282%29%20%282%29-i8U3zTcWrQss8nKM5ekseP7qFR5KVP.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>
      </div>

      {/* Content container */}
      <div className="relative z-10">
        <NavBar />
        <ProfileDropdown />

        {/* Hero section with better contrast */}
        <section className="flex flex-col items-center justify-center min-h-[90vh] px-4 sm:px-6 pt-24">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="mb-8">
              <PoweredByBadge />
            </div>

            {/* Enhanced hero with better contrast */}
            <div className="relative">
              {/* Background for better contrast */}
              <div className="absolute inset-0 bg-background/80 dark:bg-background/40 rounded-2xl blur-3xl"></div>
              <div className="relative z-10">
                <TypingHero />
              </div>
            </div>

            <div className="h-px w-24 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto my-8"></div>

            {/* Enhanced description with better contrast */}
            <div className="relative">
              <div className="absolute inset-0 bg-background/60 dark:bg-background/30 rounded-xl blur-2xl"></div>
              <p className="relative z-10 text-foreground dark:text-muted-foreground max-w-xl mx-auto font-medium text-lg leading-relaxed">
                Transform your brand with AI-powered marketing tools that drive growth, engagement, and measurable results for forward-thinking businesses.
              </p>
            </div>

            {/* Enhanced stats section */}
            <motion.div
              className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto my-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <div className="text-center p-4 bg-background/80 dark:bg-background/20 backdrop-blur-sm rounded-lg border border-border/30 shadow-lg">
                <div className="flex items-center justify-center mb-2">
                  <Star className="w-5 h-5 text-primary mr-1" />
                  <span className="text-2xl font-bold text-foreground">4.9</span>
                </div>
                <p className="text-xs text-muted-foreground">Client Rating</p>
              </div>
              <div className="text-center p-4 bg-background/80 dark:bg-background/20 backdrop-blur-sm rounded-lg border border-border/30 shadow-lg">
                <div className="flex items-center justify-center mb-2">
                  <Users className="w-5 h-5 text-primary mr-1" />
                  <span className="text-2xl font-bold text-foreground">10K+</span>
                </div>
                <p className="text-xs text-muted-foreground">Campaigns</p>
              </div>
              <div className="text-center p-4 bg-background/80 dark:bg-background/20 backdrop-blur-sm rounded-lg border border-border/30 shadow-lg">
                <div className="flex items-center justify-center mb-2">
                  <Award className="w-5 h-5 text-primary mr-1" />
                  <span className="text-2xl font-bold text-foreground">98%</span>
                </div>
                <p className="text-xs text-muted-foreground">Success Rate</p>
              </div>
              <div className="text-center p-4 bg-background/80 dark:bg-background/20 backdrop-blur-sm rounded-lg border border-border/30 shadow-lg">
                <div className="flex items-center justify-center mb-2">
                  <TrendingUp className="w-5 h-5 text-primary mr-1" />
                  <span className="text-2xl font-bold text-foreground">$50M+</span>
                </div>
                <p className="text-xs text-muted-foreground">Revenue Generated</p>
              </div>
            </motion.div>

            {/* Button section - Enhanced with better styling */}
            <div className="pt-8">
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="group bg-background/80 dark:bg-background/20 backdrop-blur-sm border-border/50 hover:bg-background/90 dark:hover:bg-background/30 hover:border-primary/70 transition-all duration-300 font-semibold text-base px-8 py-3 shadow-lg"
                >
                  <Link href="/services">
                    <span>Explore Features</span>
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>

                <Button
                  asChild
                  size="lg"
                  className="group bg-gradient-to-r from-primary to-emerald-600 hover:from-primary/90 hover:to-emerald-600/90 text-primary-foreground font-semibold text-base shadow-lg hover:shadow-xl hover:shadow-primary/25 transition-all duration-300 px-8 py-3"
                >
                  <Link href="/support">
                    <Zap className="w-5 h-5 mr-2" />
                    <span>Start Free Trial</span>
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Expertise section */}
        <ExpertiseSection />

        {/* Services viewport section */}
        <ServicesViewportSection />

        {/* Pricing Section */}
        <PricingSection />

        {/* Testimonials Section */}
        <TestimonialsSection />

        {/* FAQ Section */}
        <FAQSection />

        {/* Enhanced Contact section */}
        <section id="contact" className="py-20 px-4 sm:px-6 relative bg-background/50 dark:bg-background">
          <div className="max-w-4xl mx-auto text-center space-y-12">
            <div className="space-y-6">
              <motion.h2
                className="text-4xl sm:text-5xl font-bold"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <span className="text-foreground">Ready to </span>
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-emerald-600">
                  transform?
                </span>
              </motion.h2>
              <motion.div
                className="h-px w-24 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              />
              <motion.p
                className="text-lg text-foreground dark:text-muted-foreground max-w-2xl mx-auto leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                Let's discuss how ADmyBRAND AI Suite can revolutionize your marketing strategy with cutting-edge AI technology.
              </motion.p>
            </div>

            <motion.div
              className="pt-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <div className="flex flex-col items-center space-y-6">
                <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="bg-background/80 dark:bg-background/20 backdrop-blur-sm border-border/50 hover:bg-background/90 dark:hover:bg-background/30 hover:border-primary/70 transition-all duration-300 font-semibold text-base px-8 py-3 shadow-lg"
                  >
                    <Link href="/services">
                      <span>Our Features</span>
                    </Link>
                  </Button>

                  <Button
                    asChild
                    size="lg"
                    className="bg-gradient-to-r from-primary to-emerald-600 hover:from-primary/90 hover:to-emerald-600/90 text-primary-foreground font-semibold text-base shadow-lg hover:shadow-xl hover:shadow-primary/25 transition-all duration-300 px-8 py-3"
                  >
                    <Link href="/consultation">
                      <Zap className="w-5 h-5 mr-2" />
                      <span>Free Consultation</span>
                    </Link>
                  </Button>

                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="bg-background/80 dark:bg-background/20 backdrop-blur-sm border-border/50 hover:bg-background/90 dark:hover:bg-background/30 hover:border-primary/70 transition-all duration-300 font-semibold text-base px-8 py-3 shadow-lg"
                  >
                    <Link href="/support">
                      <span>Support</span>
                    </Link>
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center max-w-2xl">
                  <div className="flex flex-col items-center space-y-2">
                    <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                      <span className="text-primary font-bold text-sm">1</span>
                    </div>
                    <p className="text-sm text-muted-foreground">No commitment required</p>
                  </div>
                  <div className="flex flex-col items-center space-y-2">
                    <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                      <span className="text-primary font-bold text-sm">2</span>
                    </div>
                    <p className="text-sm text-muted-foreground">30-minute strategy session</p>
                  </div>
                  <div className="flex flex-col items-center space-y-2">
                    <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                      <span className="text-primary font-bold text-sm">3</span>
                    </div>
                    <p className="text-sm text-muted-foreground">Expert guidance</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  )
}
