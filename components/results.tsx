"use client"

const results = [
  {
    title: "Het Resultaat",
    subtitle: "Resultaten waar je op kunt rekenen!",
  },
  {
    title: "Overaal aanwezig",
    description: "Tot wel zeven keer meer sollicitaties op jouw vacatures dan voorheen.",
  },
  {
    title: "Niet maanden wachten",
    description: "Resultaat zijn je kandidaten en een blijvende plek op het internet.",
  },
  {
    title: "Relevante kandidaten",
    description: "Met goede targeting mogen en beter gekwalificeerde kandidaten zich aanmelden.",
  },
  {
    title: "Werkelijk geheel vanuit",
    description: "Formuleer los, tocht het makkelijk - je hoeft niet alles zelf te doen.",
  },
]

export default function Results() {
  return (
    <section className="w-full bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#2B3759] mb-2">Het Resultaat</h2>
          <p className="text-gray-600 text-base">Resultaten waar je op kunt rekenen!</p>
        </div>

        {/* Results Grid - 5 columns with heart icons */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {results.slice(1).map((result, index) => (
            <div key={index} className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-[#E91E63] rounded-lg flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-base font-bold text-[#2B3759] mb-2">{result.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{result.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
