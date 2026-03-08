export default function ComparisonTable({ universities }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-mint-100">
            <th className="py-4 px-4 font-semibold text-mint-600 uppercase text-xs tracking-widest">Nombre</th>
            <th className="py-4 px-4 font-semibold text-mint-600 uppercase text-xs tracking-widest">Enfoque</th>
            <th className="py-4 px-4 font-semibold text-mint-600 uppercase text-xs tracking-widest">Precio Estimado</th>
            <th className="py-4 px-4 font-semibold text-mint-600 uppercase text-xs tracking-widest text-center">Puntaje</th>
            <th className="py-4 px-4 font-semibold text-mint-600 uppercase text-xs tracking-widest">Pros / Contras</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-mint-50">
          {universities.map((uni, idx) => (
            <tr key={idx} className="hover:bg-mint-50/50 transition-colors group">
              <td className="py-6 px-4 font-bold text-mint-900 group-hover:text-mint-600 transition-colors">{uni.name}</td>
              <td className="py-6 px-4 text-emerald-800 font-medium">
                <span className="bg-emerald-100 px-3 py-1 rounded-full text-sm">{uni.focus}</span>
              </td>
              <td className="py-6 px-4 text-mint-700 font-semibold">{uni.price}</td>
              <td className="py-6 px-4 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-mint-100 border-mint-200 border rounded-2xl">
                    <span className="font-bold text-mint-700">{uni.score}</span>
                </div>
              </td>
              <td className="py-6 px-4 text-sm max-w-xs">
                <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                        <span className="text-emerald-900 font-semibold">Pro:</span> <span className="text-emerald-700">{uni.pros}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-red-400"></span>
                        <span className="text-red-900 font-semibold">Contra:</span> <span className="text-red-700">{uni.cons}</span>
                    </div>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
