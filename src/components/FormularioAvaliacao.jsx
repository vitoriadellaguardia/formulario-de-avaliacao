  import { useState } from 'react';
  import IconeEstrela from './IconeEstrela';

  export default function FormularioAvaliacao({ onSubmit }) {
    const [selectedRating, setSelectedRating] = useState(null);

    const handleRatingClick = (rating) => {
      setSelectedRating(rating);
    };

    const handleSubmit = () => {
      if (selectedRating) {
        onSubmit(selectedRating);
      }
    };

    return (
      <div className="bg-amber-100 rounded-3xl p-10 max-w-sm w-full text-center relative overflow-hidden">

        
        {/* Estrela no topo */}
        <div className="flex justify-center mb-6">
          <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center">
            <IconeEstrela />
          </div>
        </div>

        <h2 className="text-black-400 text-2xl font-bold mb-4">
          O que você achou?
        </h2>

        <p className="text-gray-800 text-sm mb-8 leading-relaxed px-2">
          Por favor, avalie!
          
        </p>

        {/* Botões de avaliação */}
        <div className="flex justify-center space-x-4 mb-8 cursor-pointer">
          {[1, 2, 3, 4, 5].map((rating) => (
            <button
              key={rating}
              onClick={() => handleRatingClick(rating)}
              className={`w-12 h-12 rounded-full font-medium text-sm transition-all duration-200 ${
                selectedRating === rating
                  ? 'bg-pink-300 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-blue-300 hover:text-white cursor-pointer'
              }`}
            >
              {rating}
            </button>
          ))}
        </div>

        {/* Botão de submit */}
        <button
          onClick={handleSubmit}
          disabled={!selectedRating}
          className={`w-full py-3 px-6 rounded-full font-bold text-sm uppercase tracking-widest transition-all duration-200 ${
            selectedRating
              ? 'bg-pink-400 hover:bg-white hover:text-black text-white cursor-pointer'
              : 'bg-pink-400 text-white opacity-50 cursor-not-allowed'
          }`}
        >
          Enviar
        </button>
      </div>
    );
  }