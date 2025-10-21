"use client"

const steps = [
  {
    number: "1",
    title: "Ontdekken",
    description:
      "Samen bespreken we wat je nodig hebt en wat je doelen zijn. Zodat we precies weten hoe jouw website het beste resultaat oplevert.",
  },
  {
    number: "2",
    title: "Ontwerpen & Ontwikkelen",
    description:
      "Op basis van jouw wensen gaan we aan de slag met het ontwerpen van jouw website. Zowel het ontwerp is goedgekeurd, gaan we aan de slag met de ontwikkeling.",
  },
  {
    number: "3",
    title: "Opleveren & Optimaliseren",
    description:
      "We leveren een volledig werkende website of webshop op en blijven waar nodig aanpassen en verbeteren, zodat alles soepel blijft draaien.",
  },
]

export default function Approach() {
  return (
    <section id="approach" className="w-full bg-gray-50 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#2B3759] mb-4">Hoe Werkbron werkt</h2>
          <p className="text-gray-600 text-base leading-relaxed">
            Wij houden het graag simpel. In drie duidelijke stappen zorgen we dat jouw website snel en professioneel
            online staat:
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div key={step.number} className="relative">
              <div className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="text-5xl font-bold text-[#2B3759]">{step.number}</div>
                </div>
                <h3 className="text-xl font-bold text-[#2B3759] mb-3">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
