import React from "react";

interface Section8Props {
  mode: 'entrada' | 'visualizacion';
}

const Section_8: React.FC<Section8Props> = ({ mode }) => {

  const defaultValues = {
    productoServicio:
      "Producto: App personalizada para asociaciones y autónomos. Intangible, marca Wdoit, diseño simple, calidad: funcional y sin bugs, garantía: 90 días.",
    precio:
      "Precio: 60€/mes. Punto de equilibrio: 35 clientes/mes. Valor percibido: tranquilidad. Competencia: 10x más cara. Estrategia: precio bajo, sin descuentos, con valor añadido en acompañamiento.",
    distribucion:
      "Canales propios: Web, redes sociales. Canales externos: Asociaciones, gestorías, centros cívicos.",
    promocion:
      "Publicidad: posts mensuales, folletos. Promoción: demo gratuita. RRPP: podcasts. Fuerzas de ventas: fundadora. Marketing directo: email + WhatsApp.",
  };

  return (
    <div className="space-y-12">
      {/* 8.1. Plan de Marketing offline */}
      <div id="section-8-1">
        <h3 className="text-2xl font-bold text-teal-700 mb-6">
          8.1. Plan de Marketing offline
        </h3>

        {/* 8.1.1 Producto/Servicio */}
        <div
          id="section-8-1-1"
          className="border border-gray-200 rounded-lg p-4 space-y-4"
        >
          <h4 className="text-xl font-semibold text-teal-700">
            8.1.1 Producto/Servicio
          </h4>
          {mode === "entrada" ? (
            <textarea
              className="w-full p-3 border rounded-md"
              defaultValue={defaultValues.productoServicio}
            />
          ) : (
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="text-gray-800 whitespace-pre-wrap">{defaultValues.productoServicio}</p>
            </div>
          )}
        </div>

        {/* 8.1.2 Precio */}
        <div
          id="section-8-1-2"
          className="border border-gray-200 rounded-lg p-4 space-y-4"
        >
          <h4 className="text-xl font-semibold text-teal-700">8.1.2 Precio</h4>
          {mode === "entrada" ? (
            <textarea
              className="w-full p-3 border rounded-md"
              defaultValue={defaultValues.precio}
            />
          ) : (
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="text-gray-800 whitespace-pre-wrap">{defaultValues.precio}</p>
            </div>
          )}
        </div>

        {/* 8.1.3 Distribución */}
        <div
          id="section-8-1-3"
          className="border border-gray-200 rounded-lg p-4 space-y-4"
        >
          <h4 className="text-xl font-semibold text-teal-700">
            8.1.3 Distribución
          </h4>
          {mode === "entrada" ? (
            <textarea
              className="w-full p-3 border rounded-md"
              defaultValue={defaultValues.distribucion}
            />
          ) : (
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="text-gray-800 whitespace-pre-wrap">{defaultValues.distribucion}</p>
            </div>
          )}
        </div>

        {/* 8.1.4 Promoción */}
        <div
          id="section-8-1-4"
          className="border border-gray-200 rounded-lg p-4 space-y-4"
        >
          <h4 className="text-xl font-semibold text-teal-700">8.1.4 Promoción</h4>
          {mode === "entrada" ? (
            <textarea
              className="w-full p-3 border rounded-md"
              defaultValue={defaultValues.promocion}
            />
          ) : (
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="text-gray-800 whitespace-pre-wrap">{defaultValues.promocion}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Section_8;