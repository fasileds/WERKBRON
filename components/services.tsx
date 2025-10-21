"use client"

const services = [
  {
    number: "1",
    title: "Werken-bij Websites",
    description:
      "We ontwerpen werken-bij websites die het talent aantrekken en jouw bedrijf in het juiste daglicht zetten. Van de indeling en navigatie tot kleuren en typografie: alles wordt afgestemd op jouw wensen en je merkidentiteit, zodat bezoekers direct vinden wat ze zoeken.",
  },
  {
    number: "2",
    title: "Recruitment Marketing",
    description:
      "We bouwen recruitment-campagnes die de juiste vacatures bij de juiste kandidaten brengen. Van job ads op social media tot geoptimaliseerde job boards: alles wordt gericht op het bereiken van de beste kandidaten.",
  },
  {
    number: "3",
    title: "Employer Branding",
    description:
      "We versterken jouw werkgeversimago door het juist in beeld te brengen. Laat zien wat je bedrijf uniek maakt en waarom toptalent graag voor jou wil werken. Alles gericht op het aantrekken van de beste kandidaten.",
  },
  {
    number: "4",
    title: "Integraties",
    description:
      "We integreren jouw recruitment tools met elkaar, zodat je alles op één plek kunt beheren. Van ATS tot job boards: alles werkt naadloos samen, zodat je efficiënter kunt werken.",
  },
]

export default function Services() {
  return (
    <section id="services" className="w-full bg-gray-50 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#2B3759] mb-4">Onze Diensten</h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-base leading-relaxed">
            Werkbron biedt een mix van digitale recruitment-oplossingen. Of je nu begint met employer branding, je
            wervingsprocces wilt optimaliseren of op zoek bent naar een modern recruitment-platform: wij hebben de tools
            om grote dingen te realiseren.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => (
            <div key={service.number} className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-[#E91E63] text-white font-bold text-lg">
                    {service.number}
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#2B3759] mb-2">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed text-sm">{service.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
