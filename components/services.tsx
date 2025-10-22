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
    <section id="services" className="w-full bg-[#EBF1F5] mt-[-10px] py-10 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#2B3759] mb-4">
            Onze Diensten
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-sm md:text-base lg:text-lg leading-relaxed">
            Werkbron biedt een mix van digitale recruitment-oplossingen. Of je nu begint met employer branding, je
            wervingsprocces wilt optimaliseren of op zoek bent naar een modern recruitment-platform: wij hebben de tools
            om grote dingen te realiseren.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => (
            <div
              key={service.number}
              className="bg-white p-4 md:p-6 rounded-xl border border-gray-100"
              style={{
                boxShadow:
                  '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -2px rgba(0, 0, 0, 0.05)',
              }}
            >
              <div className="flex flex-col">
                {/* Title block */}
                <div className="flex items-baseline mb-4">
                  <span className="text-2xl md:text-4xl font-extrabold text-[#2B3759] mr-2 md:mr-3 leading-none">
                    {service.number}
                  </span>
                  <h3 className="text-xl md:text-3xl font-bold text-[#2B3759] leading-none">
                    {service.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-gray-700 text-sm md:text-lg leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
