import React, { useState } from "react";

interface Section3Props {
  mode: 'entrada' | 'visualizacion';
  showTitles?: boolean;
}

const Section_3: React.FC<Section3Props> = ({ mode, showTitles = true }) => {
  const [productoServicio, setProductoServicio] = React.useState("En Wdoit creamos apps personalizadas y soluciones digitales a medida para pequeñas organizaciones, autónomos, asociaciones y pymes que necesitan digitalizarse sin complicaciones.\nNo vendemos software genérico ni plantillas impersonales. Escuchamos tus procesos reales —ya sea gestionar ensayos de un coro, registrar la jornada laboral desde el móvil o coordinar pagos en una asociación— y construimos una herramienta simple, funcional y hecha para ti, que funcione desde el primer día incluso si solo usas un teléfono.\n\nCada solución incluye:\n✅ Diseño centrado en tu rutina diaria (nada de tecnicismos).\n✅ Acompañamiento humano: te explicamos, instalamos y seguimos cerca hasta que te sientas seguro.\n✅ Todo incluido: desarrollo, formación básica, soporte inicial y actualizaciones menores.\n\nNuestro objetivo no es que tengas una app… es que ganes tiempo, reduzcas estrés y puedas centrarte en lo que realmente haces bien.");

  const [leanCanvasValues, setLeanCanvasValues] = React.useState<Record<string, string>>(() => {
    const defaults: Record<string, string> = {
      problema: 'Pequeñas empresas, autónomos y asociaciones se sienten rezagados frente a la tecnología. No tienen conocimientos técnicos, recursos o acompañamiento para digitalizarse. Esto les genera pérdida de tiempo, errores, estrés y falta de profesionalismo.',
      'segmentos-clientes': 'Autónomos, pequeñas empresas, asociaciones y pymes que necesitan digitalizarse pero carecen de conocimientos técnicos o recursos. Especialmente en entornos donde el uso principal de tecnología es el móvil.',
      'propuesta-valor': 'Convertimos problemas en soluciones digitales inteligentes, desde aplicaciones móviles hasta sistemas de automatización empresarial, con un enfoque ágil, escalable y centrado en el usuario. Escuchamos activamente los pain points de nuestros clientes para diseñar herramientas que ahorran tiempo, reducen errores, mejoran la comunicación interna y potencian la eficiencia.',
      solucion: 'Desarrollamos apps personalizadas y procesos de digitalización simples y fáciles de usar, incluso para quienes solo utilizan un móvil. El proceso incluye escucha activa, validación con colectivo, desarrollo MVP, prueba gratuita y entrega con formación inicial.',
      'ventaja-diferencial': 'Enfocamos en la accesibilidad y el acompañamiento humano. Nuestra red de talento freelance (priorizando mujeres y personas no binarias) ofrece soluciones tecnológicas sin complicaciones, con soporte continuo y un enfoque empático y cercano.',
      'flujo-ingresos': 'Suscripción mensual (29–99 €/mes) por apps personalizadas y servicios de digitalización. También ventas puntuales de desarrollo a medida.',
      'estructura-costes': 'Costes fijos: asesoría, herramientas, hosting, telefonía. Costes variables: freelancers por proyecto. Sin sede física ni empleados fijos en fase inicial.',
      'metricas-clave': 'Número de clientes activos, tasa de retención (objetivo >90%), CAC (coste de adquisición), LTV (valor de vida del cliente), tiempo de entrega de proyectos, satisfacción del cliente (NPS).',
      canales: 'Presencial (ferias locales, ayuntamientos)',
    };
    const values: Record<string, string> = {};
    Object.keys(defaults).forEach(id => {
      const saved = localStorage.getItem(`lean-${id}`);
      values[id] = saved || defaults[id];
    });
    return values;
  });

  const [okrs, setOkrs] = React.useState([
    {
      id: 'okr1',
      title: 'OKR 1: Validar y escalar la propuesta de valor con clientes reales',
      objective: 'Demostrar que nuestra solución resuelve un problema real para nuestros segmentos clave y genera lealtad.',
      keyResults: [
        '✅ Conseguir 50 clientes activos (asociaciones + autónomos) en los próximos 12 meses.',
        '✅ Alcanzar una tasa de retención mensual ≥ 90% (churn < 10%).',
        '✅ Obtener un NPS (Net Promoter Score) ≥ 70 en encuestas de satisfacción.'
      ]
    },
    {
      id: 'okr2',
      title: 'OKR 2: Consolidar el modelo operativo inclusivo y escalable',
      objective: 'Construir una red de talento femenino y no binario que entregue soluciones de calidad con acompañamiento humano.',
      keyResults: [
        '✅ Incorporar y formar a 10 profesionales femeninas/no binarias en la red de Wdoit.',
        '✅ El 100% de los proyectos entregados incluyen acompañamiento humano real (instalación + formación + soporte inicial).',
        '✅ Reducir el tiempo medio de implementación a ≤ 7 días desde la contratación.'
      ]
    },
    {
      id: 'okr3',
      title: 'OKR 3: Posicionar a Wdoit como referente en digitalización accesible',
      objective: 'Generar visibilidad y confianza en nuestro nicho mediante casos reales y alianzas estratégicas.',
      keyResults: [
        '✅ Publicar 12 casos de éxito reales (1 por mes) en web y redes.',
        '✅ Establecer 3 alianzas estratégicas con gestorías, ayuntamientos o centros cívicos.',
        '✅ Conseguir que el 30% de nuevos clientes provengan de recomendaciones orgánicas.'
      ]
    }
  ]);

  if (mode === 'visualizacion') {
    return (
      <div className="space-y-8">
        {showTitles && <h2 className="text-2xl font-bold text-teal-700 mb-6">3. DEFINIR EL MODELO DE NEGOCIO</h2>}

        <div>
          <h3 className="text-xl font-semibold text-teal-700 mb-4">3.1. Producto / Servicio</h3>
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="text-gray-800 whitespace-pre-wrap">{productoServicio || "Pendiente de completar"}</p>
          </div>
        </div>

        {/* Section 3.4 */}
        <div>
          <h3 className="text-xl font-semibold text-teal-700 mb-4">3.4. Lean Canvas</h3>
          {mode === 'visualizacion' ? (
            <div className="space-y-8">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-teal-700">Lean Canvas</h3>
                <p className="text-gray-600">Visualización de los 9 bloques fundamentales de tu modelo de negocio</p>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
                {Object.entries(leanCanvasValues).map(([id, value]) => (
                  <div key={id} className="bg-gray-50 rounded-lg shadow-sm p-4">
                    <h4 className="text-lg font-bold mb-2 text-teal-700">{id}</h4>
                    <p className="text-gray-700 text-sm leading-relaxed text-justify">
                      {value || 'No hay contenido disponible'}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-teal-700">Lean Canvas</h3>
                <p className="text-gray-600">Completa los 9 bloques fundamentales de tu modelo de negocio</p>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
                {Object.entries(leanCanvasValues).map(([id, value]) => (
                  <div key={id} className="border border-teal-300 rounded-lg p-4 bg-white shadow-sm">
                    <h4 className="text-lg font-bold text-teal-700 mb-2">{id}</h4>
                    <textarea
                      className="w-full bg-gray-50 p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500"
                      rows={6}
                      value={value}
                      onChange={(e) => setLeanCanvasValues((prev) => ({ ...prev, [id]: e.target.value }))}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Section 3.5 */}
        <div>
          <h3 className="text-xl font-semibold text-teal-700 mb-4">3.5. Objetivos y Resultados Clave (OKR)</h3>
          {mode === 'visualizacion' ? (
            <div className="space-y-6">
              {okrs.map(okr => (
                <div key={okr.id} className="border border-teal-300 rounded-lg p-4 bg-white shadow-sm">
                  <h4 className="text-lg font-bold text-teal-700 mb-2">{okr.title}</h4>
                  <p className="text-gray-700 text-sm leading-relaxed mb-4">{okr.objective}</p>
                  <ul className="list-disc list-inside text-gray-700 text-sm">
                    {okr.keyResults.map((kr, index) => (
                      <li key={index}>{kr}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-8">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-teal-700">Establecimiento de Objetivos y Resultados Clave (OKR)</h3>
                <p className="text-gray-600">
                  Con nuestro modelo de negocio tomando forma, vamos a establecer los objetivos y resultados clave (OKR) de nuestra startup. Son esenciales para establecer nuestros objetivos estratégicos de una forma ágil y plasmados de forma trimestral.
                </p>
              </div>
              <div className="space-y-6">
                {okrs.map(okr => (
                  <div key={okr.id} className="border border-teal-300 rounded-lg p-4 bg-white shadow-sm">
                    <h4 className="text-lg font-bold text-teal-700 mb-2">{okr.title}</h4>
                    <textarea
                      className="w-full bg-gray-50 p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500 mb-4"
                      rows={3}
                      value={okr.objective}
                      onChange={(e) => setOkrs((prev) => prev.map((item) => item.id === okr.id ? { ...item, objective: e.target.value } : item))}
                    />
                    <div className="space-y-2">
                      {okr.keyResults.map((kr, index) => (
                        <textarea
                          key={index}
                          className="w-full bg-gray-50 p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500"
                          rows={2}
                          value={kr}
                          onChange={(e) => setOkrs((prev) => prev.map((item) => item.id === okr.id ? {
                            ...item,
                            keyResults: item.keyResults.map((k, i) => i === index ? e.target.value : k)
                          } : item))}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {showTitles && <h2 className="text-2xl font-bold text-teal-700 mb-6">3. DEFINIR EL MODELO DE NEGOCIO</h2>}

      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-teal-700">3.1. Producto / Servicio</h3>
        <div className="text-rose-600 italic text-sm leading-relaxed">
          Que vamos a hacer, definiendo que problema ayudamos a resolver.
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Descripción del Producto / Servicio
          </label>
          <textarea
            className="w-full min-h-[200px] px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-vertical"
            value={productoServicio}
            onChange={(e) => setProductoServicio(e.target.value)}
            placeholder="Describe qué producto o servicio ofreces y qué problema resuelve..."
          />
        </div>
      </div>

      {/* Section 3.4 - Lean Canvas */}
      <div>
        <h3 className="text-xl font-semibold text-teal-700 mb-4">3.4. Lean Canvas</h3>
        <div className="space-y-8">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold text-teal-700">Lean Canvas</h3>
            <p className="text-gray-600">Completa los 9 bloques fundamentales de tu modelo de negocio</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {Object.entries(leanCanvasValues).map(([id, value]) => (
              <div key={id} className="border border-teal-300 rounded-lg p-4 bg-white shadow-sm">
                <h4 className="text-lg font-bold text-teal-700 mb-2">{id}</h4>
                <textarea
                  className="w-full bg-gray-50 p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  rows={6}
                  value={value}
                  onChange={(e) => setLeanCanvasValues((prev) => ({ ...prev, [id]: e.target.value }))}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Section 3.5 - OKR */}
      <div>
        <h3 className="text-xl font-semibold text-teal-700 mb-4">3.5. Objetivos y Resultados Clave (OKR)</h3>
        <div className="space-y-8">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold text-teal-700">Establecimiento de Objetivos y Resultados Clave (OKR)</h3>
            <p className="text-gray-600">
              Con nuestro modelo de negocio tomando forma, vamos a establecer los objetivos y resultados clave (OKR) de nuestra startup. Son esenciales para establecer nuestros objetivos estratégicos de una forma ágil y plasmados de forma trimestral.
            </p>
          </div>
          <div className="space-y-6">
            {okrs.map(okr => (
              <div key={okr.id} className="border border-teal-300 rounded-lg p-4 bg-white shadow-sm">
                <h4 className="text-lg font-bold text-teal-700 mb-2">{okr.title}</h4>
                <textarea
                  className="w-full bg-gray-50 p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500 mb-4"
                  rows={3}
                  value={okr.objective}
                  onChange={(e) => setOkrs((prev) => prev.map((item) => item.id === okr.id ? { ...item, objective: e.target.value } : item))}
                />
                <div className="space-y-2">
                  {okr.keyResults.map((kr, index) => (
                    <textarea
                      key={index}
                      className="w-full bg-gray-50 p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500"
                      rows={2}
                      value={kr}
                      onChange={(e) => setOkrs((prev) => prev.map((item) => item.id === okr.id ? {
                        ...item,
                        keyResults: item.keyResults.map((k, i) => i === index ? e.target.value : k)
                      } : item))}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Section_3;