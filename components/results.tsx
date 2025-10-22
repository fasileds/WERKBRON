"use client"

const results = [
  {
    title: "Overal aanwezig",
    description: "Tot wel zeven keer meer bereik via onze software en campagnes",
  },
  {
    title: "Niet maanden wachten",
    description: "Resultaat zijn zichtbaar binnen weken, niet maanden",
  },
  {
    title: "Relevante kandidaten",
    description: "Met goede targeting maken wij betere matches",
  },
  {
    title: "Werkt geheel vanzelf",
    description: "Eenmaal live, blijft het draaien - jij hoeft alleen te selecteren",
  },
]

const DARK_BLUE = "text-[#2B3759]"

export default function Results() {
  return (
    <section className="w-full bg-[#EBF1F5] py-16 mt-[-100px] md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
          
          {/* Title Column */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1 flex flex-col items-center md:items-start justify-start mb-8 md:mb-0">
            <h2 className={`text-3xl md:text-4xl font-extrabold ${DARK_BLUE} mb-2 leading-tight text-center md:text-left`}>
              Het Resultaat
            </h2>
            <p className="text-gray-600 text-sm md:text-base leading-relaxed text-center md:text-left">
              Resultaten waar je op kunt <br />rekenen!
            </p>
          </div>

          {/* Result Items */}
          {results.map((result, index) => (
            <div key={index} className="col-span-1 flex flex-col items-center lg:items-center text-center mb-6 md:mb-0">
              
              {/* Icon */}
              <div className="mb-4">
                {/* Mobile Icon */}
                <img 
                  src="/herticon.png" 
                  alt="Mobile icon" 
                  className="w-10 h-10 md:hidden object-contain"
                />
                {/* Desktop Icon */}
                <img 
                  src="/Frame 1000007624 (2).png" 
                  alt="Desktop icon" 
                  className="w-12 h-12 hidden md:block object-contain"
                />
              </div>
              
              {/* Title */}
              <h3 className={`text-lg md:text-xl font-extrabold ${DARK_BLUE} mb-2 md:mb-3`}>
                {result.title}
              </h3>
              
              {/* Description */}
              <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                {result.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
