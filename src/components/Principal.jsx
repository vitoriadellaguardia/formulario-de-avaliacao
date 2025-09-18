import { useState } from 'react';
import FormularioAvaliacao from './FormularioAvaliacao';
import Agradecimento from './Agradecimento';

export default function Principal() {
  const [selectedRating, setSelectedRating] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleRatingSubmit = (rating) => {
    setSelectedRating(rating);
    setIsSubmitted(true);
  };

  const resetRating = () => {
    setSelectedRating(null);
    setIsSubmitted(false);
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      {isSubmitted ? (
        <Agradecimento 
          selectedRating={selectedRating} 
          onReset={resetRating}
        />
      ) : (
        <FormularioAvaliacao onSubmit={handleRatingSubmit} />
      )}
    </div>
  ); /* Aqui eu usei OPERADOR TERNARIO  */
}