import IconeAgradecimento from './IconeAgradecimento';

export default function Agradecimento({ selectedRating, onReset }) {
  return (
    <div className="bg-amber-100 rounded-lg p-8 max-w-md w-full text-center">
      {/* Ícone de agradecimento */}
      <div className="flex justify-center mb-6">
        <IconeAgradecimento />
      </div>

      <p className="text-pink-600 text-sm mb-2">
        Você selecionou {selectedRating} de 5
      </p>

      <h2 className="text-black text-2xl font-semibold mb-4">
        Obrigado!
      </h2>

      <p className="text-gray-800 text-sm leading-relaxed mb-6">
        Amamos sua avaliação!
      </p>

      {/* Botão opcional para voltar */}
      <button
        onClick={onReset}
        className="text-pink-900 hover:text-emerald-500 text-sm underline transition-colors duration-200 cursor-pointer"
      >
       Avaliar de novo
      </button>
    </div>
  );
}