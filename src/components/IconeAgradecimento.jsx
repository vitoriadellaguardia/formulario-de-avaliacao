export default function IconeAgradecimento() {
  return (
    <div className="relative">
      {/* Monitor/tela */}
      <div className="w-16 h-12 bg-gray-600 rounded-lg border border-gray-500 relative">
        <div className="w-12 h-8 bg-gray-700 rounded mx-auto mt-1"></div>
      </div>
      {/* Papel/documento voando */}
      <div className="absolute -top-1 -right-3 w-7 h-5 bg-pink-500 rounded-sm transform rotate-12 shadow-lg"></div>
      {/* Ponto laranja */}
      <div className="absolute bottom-2 right-1 w-2 h-2 bg-cyan-300 rounded-full"></div>
      {/* Círculo pontilhado */}
      <div className="absolute -top-2 right-2 w-8 h-8 border-2 border-dashed border-gray-500 rounded-full opacity-60"></div>
    </div>
  );
}