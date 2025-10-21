"use client"

export default function Footer() {
  return (
    <footer className="w-full">
      {/* Main footer content */}
      <div className="bg-[#E91E63] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            {/* Left Column */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <span className="font-bold text-lg">WERKBRON</span>
              </div>
              <p className="text-pink-100 leading-relaxed text-sm">
                De recruitment partner voor MKB Nederland. Van website tot campagne: wij zorgen dat je de juiste
                kandidaten aantrekt.
              </p>
            </div>

            {/* Right Column */}
            <div>
              <h3 className="font-bold text-lg mb-4">Contact</h3>
              <div className="space-y-2 text-pink-100 text-sm">
                <p>
                  <strong>Werkbron</strong>
                </p>
                <p>Noordendorpstraat 19</p>
                <p>8922 JH Leeuwarden</p>
                <p className="mt-4 flex items-center gap-2">
                  <span>📞</span>
                  <strong>058 270 1810</strong>
                </p>
                <p className="flex items-center gap-2">
                  <span>✉️</span>
                  <strong>hallo@werkbron.nl</strong>
                </p>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-pink-400 pt-8">
            <p className="text-center text-pink-100 text-xs">© Werkbron</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
