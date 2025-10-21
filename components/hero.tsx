"use client"

export default function Hero() {
  return (
    <section id="home" className="relative w-full h-screen md:h-[600px] overflow-hidden pt-20">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://hebbkx1anhila5yf.public.blob.vercel-storage.com/BG%20Picture%20or%20Video%20%281%29-e8l4GAhaEInpsjjnYlfN9YMZsMg1kp.png)",
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col justify-center items-start px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
            Meer sollicitanten op jouw vacatures!
          </h1>
          <p className="text-lg md:text-xl text-gray-100 mb-8 leading-relaxed">
            Waarom op automatische piloot, terwijl je achterlever launt met recruitment websites die werken. Zorgvuldig
            handelt, resultaat gegarandeerd.
          </p>
          <button className="bg-[#E91E63] hover:bg-[#C2185B] text-white font-bold py-3 px-8 rounded-lg transition-colors">
            Meer informatie
          </button>
        </div>
      </div>

      <svg
        className="absolute bottom-0 left-0 right-0 w-full"
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        style={{ height: "100px" }}
      >
        <path d="M0,50 L1440,0 L1440,100 L0,100 Z" fill="white" />
      </svg>
    </section>
  )
}
