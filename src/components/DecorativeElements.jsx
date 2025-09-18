export default function DecorativeElements() {
  return (
    <>
      {/* Arcos superiores */}
      <div className="absolute -top-8 -left-8 w-16 h-16 border-4 border-blue-400 rounded-full opacity-30"></div>
      <div className="absolute -top-6 -right-10 w-20 h-20 border-4 border-blue-300 rounded-full opacity-20"></div>
      
      {/* Grid de pontos à esquerda */}
      <div className="absolute left-4 top-1/2 transform -translate-y-1/2 grid grid-cols-3 gap-1 opacity-40">
        {Array.from({length: 15}).map((_, i) => (
          <div key={i} className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
        ))}
      </div>

      {/* Padrão zigzag inferior direito */}
      <div className="absolute bottom-4 right-4 opacity-30">
        <svg width="60" height="20" viewBox="0 0 60 20" className="text-pink-400">
          <path d="M0 10 L10 0 L20 10 L30 0 L40 10 L50 0 L60 10" 
                stroke="currentColor" 
                strokeWidth="2" 
                fill="none"/>
        </svg>
      </div>
    </>
  );
}