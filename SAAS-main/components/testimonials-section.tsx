"use client"

import { motion } from "framer-motion"
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useState, useEffect } from "react"

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Marketing Director",
      company: "TechFlow Solutions",
      image: "/placeholder-user.jpg",
      rating: 5,
      quote: "ADmyBRAND AI Suite transformed our marketing strategy completely. The AI-generated content is incredibly engaging and our social media engagement increased by 300% in just 3 months. The ROI is phenomenal!",
      results: "300% increase in engagement",
    },
    {
      name: "Michael Chen",
      role: "CEO",
      company: "StartupXYZ",
      image: "/placeholder-user.jpg",
      rating: 5,
      quote: "As a startup, we needed to maximize our marketing impact with limited resources. ADmyBRAND AI Suite delivered exactly what we needed - high-quality content that resonates with our audience and drives conversions.",
      results: "150% increase in leads",
    },
    {
      name: "Emily Rodriguez",
      role: "Brand Manager",
      company: "Global Retail Corp",
      image: "/placeholder-user.jpg",
      rating: 5,
      quote: "The AI's understanding of our brand voice is remarkable. It generates content that perfectly matches our tone and style. Our team saves hours every week, and the quality is consistently excellent.",
      results: "80% time savings",
    },
    {
      name: "David Thompson",
      role: "Digital Marketing Lead",
      company: "InnovateTech",
      image: "/placeholder-user.jpg",
      rating: 5,
      quote: "The analytics and A/B testing features are game-changers. We can now optimize our campaigns in real-time and see exactly what works. Our conversion rates have never been better.",
      results: "200% increase in conversions",
    },
    {
      name: "Lisa Wang",
      role: "Founder",
      company: "EcoFriendly Products",
      image: "/placeholder-user.jpg",
      rating: 5,
      quote: "ADmyBRAND AI Suite helped us scale our marketing efforts without hiring additional staff. The platform is intuitive, the support is excellent, and the results speak for themselves.",
      results: "400% growth in online sales",
    },
  ]

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  // Auto-advance testimonials
  useEffect(() => {
    const interval = setInterval(nextTestimonial, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="py-20 px-4 sm:px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-primary/5" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-4"
          >
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
              <Quote className="w-6 h-6 text-primary" />
            </div>
          </motion.div>
          
          <motion.h2
            className="text-4xl sm:text-5xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span className="text-foreground">What Our </span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-emerald-600">
              Customers Say
            </span>
          </motion.h2>
          
          <motion.p
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Join thousands of businesses that have transformed their marketing with ADmyBRAND AI Suite
          </motion.p>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative">
          {/* Navigation buttons */}
          <Button
            variant="outline"
            size="icon"
            onClick={prevTestimonial}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-background/80 backdrop-blur-sm border-border/50 hover:bg-background hover:border-primary/50"
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          
          <Button
            variant="outline"
            size="icon"
            onClick={nextTestimonial}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-background/80 backdrop-blur-sm border-border/50 hover:bg-background hover:border-primary/50"
          >
            <ChevronRight className="w-4 h-4" />
          </Button>

          {/* Testimonial Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {testimonials.slice(currentIndex, currentIndex + 3).map((testimonial, index) => (
              <motion.div
                key={`${currentIndex}-${index}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <Card className="h-full border-border/50 bg-background/50 backdrop-blur-sm hover:border-primary/30 hover:shadow-xl transition-all duration-300">
                  <CardContent className="p-6">
                    {/* Rating */}
                    <div className="flex items-center mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                      ))}
                    </div>

                    {/* Quote */}
                    <blockquote className="text-muted-foreground mb-6 italic leading-relaxed">
                      "{testimonial.quote}"
                    </blockquote>

                    {/* Results */}
                    <div className="mb-6">
                      <div className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 text-sm font-medium">
                        {testimonial.results}
                      </div>
                    </div>

                    {/* Author */}
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary to-emerald-600 flex items-center justify-center text-white font-semibold">
                        {testimonial.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <div className="font-semibold text-foreground">{testimonial.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {testimonial.role} at {testimonial.company}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Dots indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "bg-primary w-6"
                    : "bg-border hover:bg-primary/50"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Button size="lg" className="bg-gradient-to-r from-primary to-emerald-600 hover:from-primary/90 hover:to-emerald-600/90">
            Join Our Success Stories
          </Button>
        </motion.div>
      </div>
    </section>
  )
} 