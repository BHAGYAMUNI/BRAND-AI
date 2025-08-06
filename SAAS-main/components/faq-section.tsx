"use client"

import { motion } from "framer-motion"
import { ChevronDown, HelpCircle } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"

export function FAQSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const faqs = [
    {
      question: "How does ADmyBRAND AI Suite generate content?",
      answer: "Our AI uses advanced natural language processing and machine learning algorithms trained on millions of successful marketing campaigns. It analyzes your brand voice, target audience, and industry trends to generate engaging, relevant content that resonates with your audience."
    },
    {
      question: "Can I customize the AI to match my brand voice?",
      answer: "Absolutely! ADmyBRAND AI Suite learns your brand's unique voice, tone, and style preferences. You can provide examples of your existing content, set brand guidelines, and the AI will adapt to maintain consistency across all generated content."
    },
    {
      question: "What social media platforms does it support?",
      answer: "We support all major platforms including Instagram, Facebook, Twitter, LinkedIn, TikTok, YouTube, and Pinterest. Each platform gets optimized content formats and posting schedules for maximum engagement."
    },
    {
      question: "How accurate are the analytics and reporting?",
      answer: "Our analytics provide real-time data from all connected social media platforms. You get detailed insights on engagement rates, reach, conversions, and ROI. All data is updated in real-time and presented in easy-to-understand dashboards."
    },
    {
      question: "Is there a learning curve to use the platform?",
      answer: "Not at all! ADmyBRAND AI Suite is designed with user experience in mind. The interface is intuitive and user-friendly. We also provide comprehensive onboarding, video tutorials, and 24/7 support to help you get started quickly."
    },
    {
      question: "Can I integrate with my existing marketing tools?",
      answer: "Yes! We offer seamless integrations with popular marketing tools like HubSpot, Mailchimp, Google Analytics, and more. Our API also allows custom integrations with your existing tech stack."
    },
    {
      question: "What kind of support do you provide?",
      answer: "We offer multiple support channels including live chat, email support, phone support (for Pro and Enterprise plans), and a comprehensive knowledge base. Our team of marketing experts is always ready to help you succeed."
    },
    {
      question: "Is my data secure and private?",
      answer: "Security is our top priority. We use enterprise-grade encryption, comply with GDPR and CCPA regulations, and never share your data with third parties. Your brand information and content remain completely private and secure."
    }
  ]

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index)
  }

  return (
    <section className="py-20 px-4 sm:px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-emerald-500/5" />
      
      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-4"
          >
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
              <HelpCircle className="w-6 h-6 text-primary" />
            </div>
          </motion.div>
          
          <motion.h2
            className="text-4xl sm:text-5xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span className="text-foreground">Frequently Asked </span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-emerald-600">
              Questions
            </span>
          </motion.h2>
          
          <motion.p
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Everything you need to know about ADmyBRAND AI Suite
          </motion.p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="border border-border/50 rounded-xl bg-background/50 backdrop-blur-sm overflow-hidden hover:border-primary/30 transition-all duration-300">
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-background/50 transition-colors duration-200"
                >
                  <span className="font-semibold text-foreground pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-muted-foreground transition-transform duration-300 ${
                      openFaq === index ? "rotate-180" : ""
                    }`}
                  />
                </button>
                
                <motion.div
                  initial={false}
                  animate={{
                    height: openFaq === index ? "auto" : 0,
                    opacity: openFaq === index ? 1 : 0,
                  }}
                  transition={{
                    duration: 0.3,
                    ease: "easeInOut",
                  }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-4">
                    <p className="text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p className="text-muted-foreground mb-6">
            Still have questions? Our team is here to help!
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Button variant="outline" asChild>
              <a href="/contact">Contact Support</a>
            </Button>
            <Button className="bg-gradient-to-r from-primary to-emerald-600 hover:from-primary/90 hover:to-emerald-600/90">
              Start Free Trial
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
} 