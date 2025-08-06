"use client"

import type React from "react"
import { motion } from "framer-motion"
import { NavBar } from "@/components/nav-bar"
import { Footer } from "@/components/footer"
import { CodeRain } from "@/components/code-rain"
import { ContactForm } from "@/components/contact-form"
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Sparkles,
  Linkedin,
  Github,
  Globe,
  MessageSquare,
} from "lucide-react"

export default function ContactPage() {
  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "hello@admybrand.ai",
      description: "Send us an email anytime",
      href: "mailto:hello@admybrand.ai",
    },
    {
      icon: Phone,
      title: "Phone",
      value: "+1 (555) 123-4567",
      description: "Mon-Fri from 8am to 6pm PST",
      href: "tel:+15551234567",
    },
    {
      icon: MapPin,
      title: "Office",
      value: "San Francisco, CA",
      description: "Come say hello at our HQ",
      href: "#",
    },
    {
      icon: Clock,
      title: "Response Time",
      value: "< 24 hours",
      description: "We'll get back to you quickly",
      href: "#",
    },
  ]

  const socialLinks = [
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Github, href: "#", label: "GitHub" },
    { icon: Globe, href: "#", label: "Website" },
    { icon: MessageSquare, href: "#", label: "Telegram" },
  ]

  return (
    <main className="min-h-screen bg-background text-foreground relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <CodeRain />
      </div>

      <div className="relative z-10">
      <NavBar />

        {/* Hero Section */}
        <section className="pt-24 pb-16 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-4"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                <Sparkles className="w-6 h-6 text-primary" />
              </div>
            </motion.div>

            <motion.h1
              className="text-4xl sm:text-5xl font-bold mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <span className="text-foreground">Let's Transform Your </span>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-emerald-600">
                Marketing
              </span>
            </motion.h1>

            <motion.p
              className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Ready to revolutionize your brand with AI-powered marketing? Get in touch with our team to discuss how ADmyBRAND AI Suite can drive your business growth.
            </motion.p>
          </div>
        </section>

        {/* Contact Form Section */}
        <section className="py-16 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <ContactForm />
              </motion.div>

              {/* Contact Information */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="space-y-8"
              >
                <div>
                  <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>
                  <p className="text-muted-foreground mb-8">
                    Our team of AI marketing experts is ready to help you transform your brand. Reach out to us through any of the channels below.
                  </p>
                </div>

                {/* Contact Info Cards */}
                <div className="space-y-4">
                  {contactInfo.map((info, index) => (
                    <motion.a
                      key={info.title}
                      href={info.href}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                      className="flex items-center space-x-4 p-4 rounded-lg border border-border/50 bg-background/50 backdrop-blur-sm hover:border-primary/30 hover:bg-background/80 transition-all duration-300 group"
                    >
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <info.icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{info.title}</h3>
                        <p className="text-primary font-medium">{info.value}</p>
                        <p className="text-sm text-muted-foreground">{info.description}</p>
                      </div>
                    </motion.a>
                  ))}
                </div>

                {/* Social Links */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
                  <div className="flex space-x-4">
                  {socialLinks.map((social, index) => (
                    <motion.a
                        key={social.label}
                      href={social.href}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                        className="w-12 h-12 rounded-lg bg-background/50 border border-border/50 flex items-center justify-center hover:bg-primary/10 hover:border-primary/30 transition-all duration-300"
                      >
                        <social.icon className="w-5 h-5 text-muted-foreground hover:text-primary transition-colors" />
                    </motion.a>
                  ))}
                  </div>
                </div>

                {/* Additional Info */}
                <div className="p-6 rounded-lg bg-gradient-to-br from-primary/5 to-emerald-500/5 border border-primary/20">
                  <h3 className="font-semibold mb-2">Why Choose ADmyBRAND AI Suite?</h3>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• AI-powered content generation</li>
                    <li>• Multi-platform social media management</li>
                    <li>• Advanced analytics and reporting</li>
                    <li>• 24/7 customer support</li>
                    <li>• Enterprise-grade security</li>
                  </ul>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  )
}
