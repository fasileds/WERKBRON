"use client"

import type React from "react"
import { useState } from "react"

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    company: "",
    subject: "",
    message: "",
    agree: false,
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    setFormData({
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
      company: "",
      subject: "",
      message: "",
      agree: false,
    })
  }

  return (
    <section id="contact" className="w-full bg-[#EBF1F5] mt-[-50px] md:mt-[-100px] py-12 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-8 md:mb-16">
  <h2 className="text-2xl md:text-4xl font-bold text-[#2B3759] mb-2 md:mb-4">
    Contact
  </h2>
  <p className="text-gray-600 text-sm md:text-base leading-relaxed">
    Voor vragen over onze diensten kun je het onderstaande formulier invullen. We nemen zo snel mogelijk contact
    met je op.
  </p>
</div>


        <div className="max-w-3xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
            {/* Name Fields */}
            <div className="flex flex-col md:flex-row md:space-x-4 gap-4 md:gap-6">
              <div className="flex-1 text-left">
                <label className="block text-xs md:text-sm font-medium text-[#2B3759] mb-1 md:mb-2">Voornaam*</label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="Jan"
                  className="w-full px-3 py-2 md:px-4 md:py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E91E63] bg-white text-gray-900 placeholder-gray-400 text-sm md:text-base"
                  required
                />
              </div>
              <div className="flex-1 text-left">
                <label className="block text-xs md:text-sm font-medium text-[#2B3759] mb-1 md:mb-2">Achternaam*</label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Jansen"
                  className="w-full px-3 py-2 md:px-4 md:py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E91E63] bg-white text-gray-900 placeholder-gray-400 text-sm md:text-base"
                  required
                />
              </div>
            </div>

            {/* Contact Fields */}
            <div className="flex flex-col md:flex-row md:space-x-4 gap-4 md:gap-6">
              <div className="flex-1 text-left">
                <label className="block text-xs md:text-sm font-medium text-[#2B3759] mb-1 md:mb-2">Mobiel*</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="06 12345678"
                  className="w-full px-3 py-2 md:px-4 md:py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E91E63] bg-white text-gray-900 placeholder-gray-400 text-sm md:text-base"
                  required
                />
              </div>
              <div className="flex-1 text-left">
                <label className="block text-xs md:text-sm font-medium text-[#2B3759] mb-1 md:mb-2">E-mailadres*</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="janjansen@email.nl"
                  className="w-full px-3 py-2 md:px-4 md:py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E91E63] bg-white text-gray-900 placeholder-gray-400 text-sm md:text-base"
                  required
                />
              </div>
            </div>

            {/* Company and Subject */}
            <div className="flex flex-col md:flex-row md:space-x-4 gap-4 md:gap-6">
              <div className="flex-1 text-left">
                <label className="block text-xs md:text-sm font-medium text-[#2B3759] mb-1 md:mb-2">Bedrijf</label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Bedrijf"
                  className="w-full px-3 py-2 md:px-4 md:py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E91E63] bg-white text-gray-900 placeholder-gray-400 text-sm md:text-base"
                />
              </div>
              <div className="flex-1 text-left">
                <label className="block text-xs md:text-sm font-medium text-[#2B3759] mb-1 md:mb-2">Onderwerp*</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Onderwerp"
                  className="w-full px-3 py-2 md:px-4 md:py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E91E63] bg-white text-gray-900 placeholder-gray-400 text-sm md:text-base"
                  required
                />
              </div>
            </div>

            {/* Message */}
            <div className="text-left">
              <label className="block text-xs md:text-sm font-medium text-[#2B3759] mb-1 md:mb-2">Bericht*</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Typ je bericht"
                rows={4}
                className="w-full px-3 py-2 md:px-4 md:py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E91E63] bg-white text-gray-900 placeholder-gray-400 text-sm md:text-base"
                required
              />
            </div>

            {/* Checkbox */}
            <div className="flex items-start gap-3 text-left">
              <input
                type="checkbox"
                name="agree"
                id="agree"
                checked={formData.agree}
                onChange={handleChange}
                className="mt-1 h-4 w-4 text-[#E91E63] border-gray-300 rounded focus:ring-[#E91E63] checked:bg-[#E91E63] focus:ring-offset-0"
                required
              />
              <label htmlFor="agree" className="text-xs md:text-sm text-gray-600">
                Ik ga akkoord met het verwerken van mijn gegevens
              </label>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end">
              <button
                type="submit"
                className="bg-[#E91E63] hover:bg-[#C2185B] text-white font-bold py-2 px-6 md:py-3 md:px-8 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-[#E91E63] focus:ring-offset-2 text-sm md:text-base"
              >
                Verstuur
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
