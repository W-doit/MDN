import React from 'react';

const Section_3_8_Output: React.FC = () => {
  const factors = [
    "Acompañamiento humano real y cercano",
    "Simplicidad extrema y enfoque 100% móvil",
    "Personalización real (no solo “customizable”)",
    "Modelo de suscripción asequible y predecible",
    "Cumplimiento legal garantizado",
    "Propósito social auténtico",
    "Tiempo de implementación ultrarrápido (<7 días)",
    "Canales de confianza (ayuntamientos, gestorías, centros cívicos)",
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold">Factores Clave de Éxito</h2>
      <div className="flex flex-wrap gap-2">
        {factors.map((factor, index) => (
          <span
            key={index}
            className="bg-blue-50 text-blue-800 rounded-md px-3 py-2 mb-2 inline-block"
          >
            {index + 1}. {factor}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Section_3_8_Output;