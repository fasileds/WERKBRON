"use client"

import { useState, useEffect } from "react"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: "smooth" })
    setIsOpen(false)
  }

  // Detect scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-colors duration-300 ${
        scrolled ? "bg-white" : "bg-transparent"
      }`}
    >
      <div className="flex items-center h-16">
        {/* Logo */}
        <div
          className={`relative w-60 h-16 flex items-center justify-start pl-6 transition-colors duration-300 ${
            scrolled ? "bg-[#E91E63]" : "bg-[#E91E63]"
          }`}
          style={{ clipPath: "polygon(0 0, 100% 0, 85% 100%, 0 100%)" }}
        >
          <span
            className={`font-bold text-lg transition-colors duration-300 ${
              scrolled ? "text-gray-700" : "text-white"
            }`}
          >
            WERKBRON
          </span>
        </div>

        {/* Navigation */}
        <div className="flex-1 flex justify-end items-center gap-8 px-4 md:px-8">
          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8">
            {["home", "services", "approach", "contact"].map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className={`transition-colors duration-300 font-medium text-sm ${
                  scrolled
                    ? "text-gray-700 hover:text-[#E91E63]"
                    : "text-white hover:text-[#E91E63]"
                }`}
              >
                {section === "home"
                  ? "Home"
                  : section === "services"
                  ? "Diensten"
                  : section === "approach"
                  ? "Ons Services"
                  : "Contact"}
              </button>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden flex flex-col gap-1.5"
          >
            <div
              className={`w-6 h-0.5 transition-all duration-300 ${
                scrolled ? "bg-gray-700" : "bg-white"
              } ${isOpen ? "rotate-45 translate-y-2" : ""}`}
            />
            <div
              className={`w-6 h-0.5 transition-all duration-300 ${
                scrolled ? "bg-gray-700" : "bg-white"
              } ${isOpen ? "opacity-0" : ""}`}
            />
            <div
              className={`w-6 h-0.5 transition-all duration-300 ${
                scrolled ? "bg-gray-700" : "bg-white"
              } ${isOpen ? "-rotate-45 -translate-y-2" : ""}`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <nav
          className={`md:hidden pb-4 flex flex-col gap-3 px-6 py-4 transition-colors duration-300 ${
            scrolled ? "bg-white" : "bg-black/70 backdrop-blur-md"
          }`}
        >
          {["home", "services", "approach", "contact"].map((section) => (
            <button
              key={section}
              onClick={() => scrollToSection(section)}
              className={`transition-colors duration-300 font-medium text-left text-sm ${
                scrolled
                  ? "text-gray-700 hover:text-[#E91E63]"
                  : "text-white hover:text-[#E91E63]"
              }`}
            >
              {section === "home"
                ? "Home"
                : section === "services"
                ? "Diensten"
                : section === "approach"
                ? "Ons Services"
                : "Contact"}
            </button>
          ))}
        </nav>
      )}
    </header>
  )
}
