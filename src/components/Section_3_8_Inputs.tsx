import React from 'react';

const Section_3_8_Inputs: React.FC = () => {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold">3.8. Factores clave de éxito</h2>
      <p className="text-rose-500 italic text-sm">
        Los factores claves de éxito son aquellos atributos o características de nuestro producto/servicio que satisfacen las expectativas de nuestros clientes.
      </p>
      <textarea
        className="w-full min-h-[160px] p-3 rounded bg-gray-50"
        defaultValue={`1. Acompañamiento humano real y cercano\nSimplicidad extrema y enfoque 100% móvil\nPersonalización real (no solo “customizable”)\nModelo de suscripción asequible y predecible\nCumplimiento legal garantizado (registro de jornada, RGPD)\nPropósito social auténtico (talento femenino y no binario)\nTiempo de implementación ultrarrápido (<7 días)\nCanales de confianza (ayuntamientos, gestorías, centros cívicos)`}
      />
    </div>
  );
};

export default Section_3_8_Inputs;