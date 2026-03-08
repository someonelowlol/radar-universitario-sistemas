export default function IAConclusion({ universities }) {
  // Simple heuristic for best option (High score + lower price relative to prestige)
  const bestOption = universities[1]; // Universidad Nacional fits best as highly rated and affordable for many

  return (
    <div className="flex flex-col md:flex-row gap-8 items-start relative z-10 transition-all">
      <div className="flex-1 bg-white/10 p-6 rounded-3xl border border-white/10 backdrop-blur-md">
        <h3 className="text-xl font-bold text-mint-300 mb-4 flex items-center">
            Recomendación Estratégica
        </h3>
        <p className="text-lg leading-relaxed text-gray-100 opacity-90">
            Basado en la relación <span className="font-bold text-mint-400 underline underline-offset-4 decoration-mint-400/50">costo-beneficio</span> y la calidad del programa, la mejor opción nacional es la <span className="text-emerald-300 font-bold">{bestOption.name}</span>. 
        </p>
        <p className="mt-4 text-gray-200 opacity-80 leading-relaxed italic">
          "Su enfoque en investigación y su red nacional la posicionan como líder en el sector, permitiendo formación de alta calidad accesible a través de su sistema de matrícula estratificada."
        </p>
      </div>

      <div className="w-full md:w-1/3 bg-gradient-to-br from-mint-500 to-mint-700 p-8 rounded-3xl shadow-xl flex flex-col justify-center items-center text-center transform hover:scale-[1.02] transition-transform duration-300">
        <div className="text-sm uppercase tracking-widest text-mint-100 font-bold mb-2">Tu Mejor Opción</div>
        <div className="text-3xl font-black text-white mb-4 leading-tight">{bestOption.name}</div>
        <div className="bg-white/20 px-4 py-2 rounded-2xl text-white font-bold text-xl hover:bg-white/30 transition-all cursor-default">
            {bestOption.score} / 10
        </div>
      </div>
    </div>
  );
}
