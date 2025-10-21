"use client"

import { useState } from "react"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: "smooth" })
    setIsOpen(false)
  }

  return (
    <header className="fixed top-0 w-full z-50 bg-white">
      <div className="flex items-center h-20">
        <div
          className="relative w-48 h-20 bg-[#E91E63] flex items-center justify-start pl-6"
          style={{
            clipPath: "polygon(0 0, 100% 0, 85% 100%, 0 100%)",
          }}
        >
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg text-white">WERKBRON</span>
          </div>
        </div>

        <div className="flex-1 flex justify-end items-center pr-8">
          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8">
            <button
              onClick={() => scrollToSection("home")}
              className="text-gray-700 hover:text-[#E91E63] transition-colors font-medium text-sm"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="text-gray-700 hover:text-[#E91E63] transition-colors font-medium text-sm"
            >
              Diensten
            </button>
            <button
              onClick={() => scrollToSection("approach")}
              className="text-gray-700 hover:text-[#E91E63] transition-colors font-medium text-sm"
            >
              Ons Services
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-gray-700 hover:text-[#E91E63] transition-colors font-medium text-sm"
            >
              Contact
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden flex flex-col gap-1.5">
            <div className={`w-6 h-0.5 bg-gray-900 transition-all ${isOpen ? "rotate-45 translate-y-2" : ""}`} />
            <div className={`w-6 h-0.5 bg-gray-900 transition-all ${isOpen ? "opacity-0" : ""}`} />
            <div className={`w-6 h-0.5 bg-gray-900 transition-all ${isOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <nav className="md:hidden bg-white border-t border-gray-200 pb-4 flex flex-col gap-3 px-6 py-4">
          <button
            onClick={() => scrollToSection("home")}
            className="text-gray-700 hover:text-[#E91E63] transition-colors font-medium text-left text-sm"
          >
            Home
          </button>
          <button
            onClick={() => scrollToSection("services")}
            className="text-gray-700 hover:text-[#E91E63] transition-colors font-medium text-left text-sm"
          >
            Diensten
          </button>
          <button
            onClick={() => scrollToSection("approach")}
            className="text-gray-700 hover:text-[#E91E63] transition-colors font-medium text-left text-sm"
          >
            Ons Services
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="text-gray-700 hover:text-[#E91E63] transition-colors font-medium text-left text-sm"
          >
            Contact
          </button>
        </nav>
      )}
    </header>
  )
}
