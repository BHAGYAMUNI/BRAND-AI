"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Menu, X, Monitor, Handshake, Zap, Sun, Moon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { LanguageSelector } from "@/components/language-selector"
import { useLanguage } from "@/contexts/language-context"
import { useTheme } from "next-themes"

export function NavBar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [mounted, setMounted] = useState(false)
  const pathname = usePathname()
  const { t } = useLanguage()
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = [
    { name: "Services", href: "/services" },
    { name: t("nav.projects"), href: "/projects" },
    { name: t("nav.process"), href: "/process" },
    { name: t("nav.support"), href: "/support" },
    { name: "Partnership", href: "/partnership", icon: <Handshake className="w-4 h-4" /> },
  ]

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark")
  }

  // Prevent hydration mismatch by not rendering theme-dependent content until mounted
  if (!mounted) {
    return (
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-background/80 dark:bg-black/80 backdrop-blur-md border-b border-border/50"
            : "bg-background/30 dark:bg-black/30 backdrop-blur-sm"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2" onClick={scrollToTop}>
              <Image
                src="/images/weltivation-logo.png"
                alt="Weltivation"
                width={200}
                height={50}
                className="h-14 w-auto"
                priority
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-10">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={scrollToTop}
                  className={`flex items-center space-x-2 text-base font-semibold transition-colors duration-200 hover:text-primary ${
                    pathname === item.href ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  {item.icon && item.icon}
                  <span>{item.name}</span>
                </Link>
              ))}
            </div>

            {/* Right side items - Desktop */}
            <div className="hidden lg:flex items-center space-x-6">
              <LanguageSelector />

              {/* Theme Toggle - Show placeholder until mounted */}
              <Button
                variant="ghost"
                size="icon"
                className="text-muted-foreground hover:text-foreground"
              >
                <div className="w-6 h-6" />
              </Button>

              <Link
                href="/corporate-login"
                onClick={scrollToTop}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Monitor className="w-6 h-6" />
              </Link>

              <Link href="/consultation" onClick={scrollToTop}>
                <Button className="bg-gradient-to-r from-primary to-emerald-600 hover:from-primary/90 hover:to-emerald-600/90 text-primary-foreground font-semibold text-base px-6 py-3">
                  <Zap className="w-5 h-5 mr-2" />
                  Free Consultation
                </Button>
              </Link>
            </div>

            {/* Mobile menu button and Free Consultation */}
            <div className="lg:hidden flex items-center space-x-4">
              <Button
                variant="ghost"
                size="icon"
                className="text-muted-foreground hover:text-foreground"
              >
                <div className="w-5 h-5" />
              </Button>

              <Link href="/consultation" onClick={scrollToTop}>
                <Button
                  size="sm"
                  className="bg-gradient-to-r from-primary to-emerald-600 hover:from-primary/90 hover:to-emerald-600/90 text-primary-foreground font-semibold text-sm px-4 py-2"
                >
                  <Zap className="w-4 h-4 mr-1" />
                  Free
                </Button>
              </Link>

              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                className={`lg:hidden absolute top-full left-0 right-0 z-[999] max-h-[80vh] overflow-y-auto backdrop-blur-md border-b border-border ${
                  scrolled ? "bg-background/80 dark:bg-black/80" : "bg-background/30 dark:bg-black/30"
                }`}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="px-4 py-6 space-y-4">
                  {navItems.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => {
                        setIsOpen(false)
                        scrollToTop()
                      }}
                      className={`flex items-center space-x-3 text-lg font-semibold transition-colors duration-200 hover:text-primary ${
                        pathname === item.href ? "text-primary" : "text-muted-foreground"
                      }`}
                    >
                      {item.icon && item.icon}
                      <span>{item.name}</span>
                    </Link>
                  ))}
                  <div className="pt-4 border-t border-border">
                    <Link
                      href="/consultation"
                      onClick={() => {
                        setIsOpen(false)
                        scrollToTop()
                      }}
                    >
                      <Button className="w-full bg-gradient-to-r from-primary to-emerald-600 hover:from-primary/90 hover:to-emerald-600/90 text-primary-foreground font-semibold text-lg py-3">
                        <Zap className="w-5 h-5 mr-2" />
                        Free Consultation
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.nav>
    )
  }

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/80 dark:bg-black/80 backdrop-blur-md border-b border-border/50"
          : "bg-background/30 dark:bg-black/30 backdrop-blur-sm"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2" onClick={scrollToTop}>
            <Image
              src="/images/weltivation-logo.png"
              alt="Weltivation"
              width={200}
              height={50}
              className="h-14 w-auto"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-10">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={scrollToTop}
                className={`flex items-center space-x-2 text-base font-semibold transition-colors duration-200 hover:text-primary ${
                  pathname === item.href ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {item.icon && item.icon}
                <span>{item.name}</span>
              </Link>
            ))}
          </div>

          {/* Right side items - Desktop */}
          <div className="hidden lg:flex items-center space-x-6">
            <LanguageSelector />

            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="text-muted-foreground hover:text-foreground"
            >
              {theme === "dark" ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
            </Button>

            <Link
              href="/corporate-login"
              onClick={scrollToTop}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Monitor className="w-6 h-6" />
            </Link>

            <Link href="/consultation" onClick={scrollToTop}>
              <Button className="bg-gradient-to-r from-primary to-emerald-600 hover:from-primary/90 hover:to-emerald-600/90 text-primary-foreground font-semibold text-base px-6 py-3">
                <Zap className="w-5 h-5 mr-2" />
                Free Consultation
              </Button>
            </Link>
          </div>

          {/* Mobile menu button and Free Consultation */}
          <div className="lg:hidden flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="text-muted-foreground hover:text-foreground"
            >
              {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>

            <Link href="/consultation" onClick={scrollToTop}>
              <Button
                size="sm"
                className="bg-gradient-to-r from-primary to-emerald-600 hover:from-primary/90 hover:to-emerald-600/90 text-primary-foreground font-semibold text-sm px-4 py-2"
              >
                <Zap className="w-4 h-4 mr-1" />
                Free
              </Button>
            </Link>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              className={`lg:hidden absolute top-full left-0 right-0 z-[999] max-h-[80vh] overflow-y-auto backdrop-blur-md border-b border-border ${
                scrolled ? "bg-background/80 dark:bg-black/80" : "bg-background/30 dark:bg-black/30"
              }`}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="px-4 py-6 space-y-4">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => {
                      setIsOpen(false)
                      scrollToTop()
                    }}
                    className={`flex items-center space-x-3 text-lg font-semibold transition-colors duration-200 hover:text-primary ${
                      pathname === item.href ? "text-primary" : "text-muted-foreground"
                    }`}
                  >
                    {item.icon && item.icon}
                    <span>{item.name}</span>
                  </Link>
                ))}
                <div className="pt-4 border-t border-border">
                  <Link
                    href="/consultation"
                    onClick={() => {
                      setIsOpen(false)
                      scrollToTop()
                    }}
                  >
                    <Button className="w-full bg-gradient-to-r from-primary to-emerald-600 hover:from-primary/90 hover:to-emerald-600/90 text-primary-foreground font-semibold text-lg py-3">
                      <Zap className="w-5 h-5 mr-2" />
                      Free Consultation
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  )
}
