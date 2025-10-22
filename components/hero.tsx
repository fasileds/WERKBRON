"use client"

export default function Hero() {
  return (
    <section
      id="home"
      className="relative w-full bg-[#EBF1F5] h-screen md:h-[600px] overflow-hidden pt-20 "
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/BG Picture or Video (2).png')",
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Diagonal SVG Bottom-Right with reduced corner roundness */}
      <svg
        className="absolute right-0 bottom-0 w-[13%] h-[30%] md:w-[10%] md:h-[25%]"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        {/* Straight diagonal with tighter corner curve */}
        <path d="M0,100 Q98,98 100,0 L100,100 Z" fill="white" />
      </svg>

      {/* Content */}
      <div className="relative h-full flex flex-col justify-center items-start px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full z-10">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
            Meer sollicitanten op jouw vacatures!
          </h1>
          <p className="text-lg md:text-xl text-gray-100 mb-8 leading-relaxed">
            Waarom op automatische piloot, terwijl je achterover leunt met recruitment websites die werken. Zorgvuldig
            handelt, resultaat gegarandeerd.
          </p>
          <button className="bg-[#E91E63] hover:bg-[#C2185B] text-white font-bold py-3 px-8 rounded-lg transition-colors">
            Meer informatie
          </button>
        </div>
      </div>
    </section>
  )
}
