"use client"

import { motion } from "framer-motion"
import { Check, Star, Zap, Crown, Sparkles, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

export function PricingSection() {
  const pricingTiers = [
    {
      name: "Starter",
      price: "$29",
      period: "/month",
      description: "Perfect for small businesses and startups",
      icon: <Zap className="w-6 h-6" />,
      gradient: "from-blue-500 to-cyan-600",
      features: [
        "AI-powered content generation",
        "Social media scheduling",
        "Basic analytics dashboard",
        "5 social media accounts",
        "Email support",
        "100 AI-generated posts/month",
      ],
      cta: "Start Free Trial",
      popular: false,
    },
    {
      name: "Pro",
      price: "$99",
      period: "/month",
      description: "Ideal for growing businesses and marketing teams",
      icon: <Star className="w-6 h-6" />,
      gradient: "from-purple-500 to-pink-600",
      features: [
        "Everything in Starter",
        "Advanced AI content optimization",
        "Multi-platform campaign management",
        "Unlimited social media accounts",
        "Priority support",
        "Unlimited AI-generated content",
        "Advanced analytics & reporting",
        "Team collaboration tools",
        "Custom brand voice training",
        "A/B testing for campaigns",
      ],
      cta: "Start Free Trial",
      popular: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      description: "For large organizations with advanced needs",
      icon: <Crown className="w-6 h-6" />,
      gradient: "from-emerald-500 to-teal-600",
      features: [
        "Everything in Pro",
        "Custom AI model training",
        "Dedicated account manager",
        "White-label solutions",
        "API access & integrations",
        "Custom reporting & dashboards",
        "24/7 phone support",
        "On-site training",
        "SLA guarantees",
        "Custom feature development",
      ],
      cta: "Contact Sales",
      popular: false,
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-emerald-500/5" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-4"
          >
            <Badge variant="secondary" className="mb-4">
              <Sparkles className="w-4 h-4 mr-2" />
              Pricing Plans
            </Badge>
          </motion.div>
          
          <motion.h2
            className="text-4xl sm:text-5xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span className="text-foreground">Choose Your </span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-emerald-600">
              Growth Plan
            </span>
          </motion.h2>
          
          <motion.p
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Start with our free trial. No credit card required. Cancel anytime.
          </motion.p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingTiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative group ${
                tier.popular ? "md:-mt-4 md:mb-4" : ""
              }`}
            >
              {/* Popular badge */}
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20">
                  <Badge className="bg-gradient-to-r from-purple-500 to-pink-600 text-white border-0 px-4 py-2">
                    <Star className="w-4 h-4 mr-1" />
                    Most Popular
                  </Badge>
                </div>
              )}

              {/* Card */}
              <div className={`h-full rounded-2xl border-2 p-8 relative overflow-hidden transition-all duration-300 ${
                tier.popular
                  ? "border-primary/50 bg-gradient-to-br from-primary/10 via-background to-emerald-500/10 shadow-2xl shadow-primary/20"
                  : "border-border/50 bg-background/50 backdrop-blur-sm hover:border-primary/30 hover:shadow-xl"
              }`}>
                
                {/* Background gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${tier.gradient} opacity-5 group-hover:opacity-10 transition-opacity duration-300`} />
                
                <div className="relative z-10">
                  {/* Header */}
                  <div className="text-center mb-8">
                    <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-r ${tier.gradient} mb-4`}>
                      <div className="text-white">
                        {tier.icon}
                      </div>
                    </div>
                    
                    <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
                    <p className="text-muted-foreground mb-6">{tier.description}</p>
                    
                    <div className="mb-6">
                      <span className="text-4xl font-bold">{tier.price}</span>
                      <span className="text-muted-foreground">{tier.period}</span>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="space-y-4 mb-8">
                    {tier.features.map((feature, featureIndex) => (
                      <motion.div
                        key={featureIndex}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: featureIndex * 0.05 }}
                        className="flex items-start space-x-3"
                      >
                        <Check className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <Button
                    asChild
                    className={`w-full group ${
                      tier.popular
                        ? "bg-gradient-to-r from-primary to-emerald-600 hover:from-primary/90 hover:to-emerald-600/90 text-white shadow-lg hover:shadow-xl"
                        : "bg-background/80 border border-border hover:bg-background hover:border-primary/50"
                    }`}
                  >
                    <Link href={tier.name === "Enterprise" ? "/contact" : "/support"}>
                      {tier.cta}
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </div>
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
          <p className="text-muted-foreground mb-4">
            All plans include a 14-day free trial. No credit card required.
          </p>
          <Button variant="outline" asChild>
            <Link href="/contact">
              Need a custom plan? Contact us
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
} 