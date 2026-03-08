import { useState } from 'react';
import { Search, GraduationCap, MapPin, DollarSign, BrainCircuit } from 'lucide-react';
import ComparisonTable from './components/ComparisonTable';
import IAConclusion from './components/IAConclusion';

const universitiesData = [
  {
    name: 'Universidad de los Andes',
    location: 'Bogotá',
    focus: 'Interdisciplinario',
    price: '~ $26.8M /semestre',
    pros: 'Prestigio, Excelencia académica',
    cons: 'Costo elevado',
    score: 9.5
  },
  {
    name: 'Universidad Nacional de Colombia',
    location: 'Bogotá / Medellín',
    focus: 'Técnico / Investigativo',
    price: '$0 - $6.4M /semestre',
    pros: 'Calidad, Bajo costo (estratos bajos)',
    cons: 'Admisión muy competitiva',
    score: 9.8
  },
  {
    name: 'Pontificia Univ. Javeriana',
    location: 'Bogotá',
    focus: 'Digital / Competitivo',
    price: '~ $19.2M /semestre',
    pros: 'Infraestructura, Red de contactos',
    cons: 'Costo elevado',
    score: 9.0
  },
  {
    name: 'Universidad del Cauca',
    location: 'Popayán',
    focus: 'Regional / Técnico',
    price: '~ $450k /semestre',
    pros: 'Economía, Calidad docente',
    cons: 'Ubicación regional',
    score: 8.5
  },
  {
    name: 'Universidad Jorge Tadeo Lozano',
    location: 'Bogotá',
    focus: 'Innovación / IA',
    price: '~ $8.2M /semestre',
    pros: 'Enfoque moderno, Flexibilidad',
    cons: 'Menor enfoque investigativo',
    score: 8.2
  },
];

function App() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredUniversities = universitiesData.filter(uni => 
    uni.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-mint-50 flex flex-col items-center py-12 px-4">
      <header className="w-full max-w-6xl flex flex-col items-center mb-16 text-center">
        <div className="mb-4 p-3 bg-mint-100 rounded-full border border-mint-200">
          <GraduationCap className="w-10 h-10 text-mint-600" />
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-mint-900 tracking-tight">
          Radar Universitario <span className="text-mint-500 font-medium">Premium</span>
        </h1>
        <p className="mt-4 text-emerald-800 text-lg max-w-2xl font-medium">
          Investiga y compara las mejores opciones para tu carrera de Ingeniería de Sistemas en Colombia.
        </p>
      </header>

      <div className="w-full max-w-4xl relative mb-12">
        <div className="flex items-center bg-white p-4 rounded-3xl shadow-xl border border-mint-100 transition-all hover:shadow-2xl hover:border-mint-200 group">
          <Search className="w-6 h-6 text-mint-400 mr-4 group-hover:text-mint-500 transition-colors" />
          <input 
            type="text" 
            placeholder="Busca por nombre de universidad..." 
            className="w-full text-lg outline-none bg-transparent text-mint-900 placeholder-mint-300"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <main className="w-full max-w-6xl grid grid-cols-1 gap-12">
        <div className="bg-white p-8 rounded-[40px] shadow-lg border border-mint-100 overflow-hidden">
          <div className="flex items-center mb-6">
            <h2 className="text-2xl font-bold text-mint-900 mr-2">Tabla Comparativa</h2>
            <div className="h-1 flex-1 bg-mint-50 rounded-full"></div>
          </div>
          <ComparisonTable universities={filteredUniversities} />
        </div>

        <section className="bg-mint-900 p-10 rounded-[40px] shadow-2xl relative overflow-hidden text-white">
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-mint-500/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="flex items-center mb-8 relative z-10">
            <BrainCircuit className="w-8 h-8 text-mint-300 mr-4 animate-pulse" />
            <h2 className="text-2xl font-bold bg-gradient-to-r from-white to-mint-300 bg-clip-text text-transparent">Conclusión de la IA</h2>
          </div>
          <IAConclusion universities={universitiesData} />
        </section>
      </main>

      <footer className="mt-20 text-mint-400 text-sm font-medium">
        © 2024 Radar Universitario • Colombia
      </footer>
    </div>
  );
}

export default App;
