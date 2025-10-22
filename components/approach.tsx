"use client"

const steps = [
  {
    number: "1",
    title: "Ontdekken",
    description:
      "Samen bespreken we wat je nodig hebt en wat je doelen zijn, zodat we precies weten hoe jouw website het beste resultaat oplevert.",
  },
  {
    number: "2",
    title: "Ontwerpen & Ontwikkelen",
    description:
      "Op basis van jouw wensen gaan we aan de slag met het ontwerpen van jouw website. Zodra het ontwerp is goedgekeurd, gaan we aan de slag met de ontwikkeling.",
  },
  {
    number: "3",
    title: "Opleveren & Optimaliseren",
    description:
      "We leveren een volledig werkende website of webshop op en blijven waar nodig aanpassen en verbeteren, zodat alles soepel blijft draaien.",
  },
]

const DARK_BLUE = "text-[#2B3759]"

export default function Approach() {
  return (
    <section id="approach" className="w-full mt-[-100px] bg-[#EBF1F5] py-8 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Content */}
        <div className="text-center max-w-3xl mx-auto mb-6 md:mb-16">
          <h2 className={`text-xl sm:text-2xl md:text-4xl font-bold ${DARK_BLUE} mb-2 md:mb-4`}>
            Hoe Werkbron werkt
          </h2>
          <p className="text-gray-600 text-xs sm:text-sm md:text-lg leading-relaxed">
            Wij leveren maatwerkoplossingen die perfect aansluiten op jouw behoeften. <br/>
            Zo werkt ons proces stap voor stap:
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {steps.map((step) => (
            <div 
              key={step.number} 
              className="bg-white p-4 sm:p-6 md:p-10 rounded-xl shadow-lg border border-gray-100"
              style={{
                 boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -2px rgba(0, 0, 0, 0.05)',
              }}
            >
              <div className="text-left">
                {/* Number */}
                <div className={`text-3xl sm:text-4xl md:text-6xl font-extrabold ${DARK_BLUE} mb-2 sm:mb-3 md:mb-6`}>
                  {step.number}
                </div>
                
                {/* Title */}
                <h3 className={`text-base sm:text-lg md:text-xl font-bold ${DARK_BLUE} mb-1 sm:mb-2 md:mb-4`}>
                  {step.title}
                </h3>
                
                {/* Description */}
                <p className="text-gray-600 text-xs sm:text-sm md:text-base leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
