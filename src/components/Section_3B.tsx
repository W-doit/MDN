import React, { useState } from 'react';

interface Section3BProps {
  mode: 'entrada' | 'visualizacion';
  showTitles?: boolean;
}

const Section_3B: React.FC<Section3BProps> = ({ mode, showTitles = true }) => {
  // State for Section 3.7
  const section_3_7_subsections = [
    {
      id: '3.7.1',
      title: '3.7.1. Realización del análisis de la competencia',
      guide: 'Describe cómo has realizado el análisis de la competencia: fuentes consultadas, herramientas usadas, criterios de comparación, etc.',
      defaultValue: 'Se ha realizado una búsqueda activa en Google con términos como "app para asociaciones", "registro de jornada móvil", "digitalización para autónomos", y se ha revisado el mercado de apps en Play Store/App Store, marketplaces de freelancers (Malt, Workana), y agencias digitales locales. También se han analizado soluciones genéricas como Notion, Trello o Typeform. El enfoque ha sido identificar si ofrecen: acompañamiento humano, simplicidad para no tecnólogos, y precios accesibles para microempresas.'
    },
    {
      id: '3.7.2',
      title: '3.7.2. Preguntas a responder tras realizar un análisis de la competencia',
      guide: 'Responde a las preguntas clave sobre la competencia: quiénes son, dónde están, a quién atienden, qué ofrecen, fortalezas y debilidades, etc.',
      defaultValue: '• Competidores directos: muy pocos. Algunas apps como "Asociapp" o "TimeTrack" abordan nichos parciales, pero sin acompañamiento humano ni enfoque en no tecnólogos.\n• Competidores indirectos:\n– SaaS genéricas (Notion, Airtable): potentes, pero con curva de aprendizaje alta y sin soporte personalizado.\n– Agencias digitales: ofrecen desarrollo a medida, pero con precios elevados (2.000–10.000 €) y sin enfoque en usabilidad móvil.\n– Freelancers en plataformas: calidad variable, sin garantía de experiencia de usuario ni soporte postventa.\n• Fortalezas de la competencia: escalabilidad técnica, presencia en grandes ciudades, integraciones complejas.\n• Debilidades: ausencia de acompañamiento humano, enfoque técnico, precios inaccesibles para microempresas, y poca empatía con no tecnólogos.\n• Nuestra ventaja diferencial: combinamos apps personalizadas + acompañamiento humano real + enfoque 100% móvil + precios accesibles + propósito inclusivo (talento femenino/no binario).'
    },
    {
      id: '3.7.3',
      title: '3.7.3. Análisis de las 5 Fuerzas de Porter',
      guide: 'Aplica el modelo de las 5 Fuerzas de Porter a tu sector: rivalidad, amenaza de nuevos competidores, poder de clientes, poder de proveedores, y amenaza de sustitutos.',
      defaultValue: '1. Rivalidad entre competidores existentes: Baja a media. El mercado está fragmentado y pocos actores ofrecen una solución integral para no tecnólogos.\nAmenaza de nuevos competidores: Media. La barrera técnica es baja (herramientas low-code), pero replicar el acompañamiento humano + propósito inclusivo requiere compromiso real, no solo tecnología.\nPoder de negociación de los clientes: Alto. Los clientes son sensibles al precio y tienen alternativas gratuitas (WhatsApp, Excel). Por eso, Wdoit apuesta por valor emocional y funcional claro: tranquilidad, tiempo, profesionalismo.\nPoder de negociación de los proveedores: Bajo. Las herramientas tecnológicas (Firebase, Google Cloud) son estandarizadas y competitivas. El "talento" es una red flexible, no un proveedor único.\nAmenaza de productos sustitutivos: Alta. WhatsApp, Excel, papel y llamadas siguen siendo la norma. La clave está en hacer la transición tan simple y valiosa que supere la inercia del cliente.'
    }
  ];

  const [section_3_7_values, setSection_3_7_Values] = useState<Record<string, string>>(
    section_3_7_subsections.reduce((acc, subsection) => {
      acc[subsection.id] = subsection.defaultValue;
      return acc;
    }, {} as Record<string, string>)
  );

  const handleSection_3_7_Change = (id: string, value: string) => {
    setSection_3_7_Values(prev => ({ ...prev, [id]: value }));
  };

  // Section 3.8 factors
  const section_3_8_factors = [
    "Acompañamiento humano real y cercano",
    "Simplicidad extrema y enfoque 100% móvil",
    "Personalización real (no solo \"customizable\")",
    "Modelo de suscripción asequible y predecible",
    "Cumplimiento legal garantizado",
    "Propósito social auténtico",
    "Tiempo de implementación ultrarrápido (<7 días)",
    "Canales de confianza (ayuntamientos, gestorías, centros cívicos)",
  ];

  const loadLeanCanvasValues = () => {
    const leanCanvasDefaults: Record<string, string> = {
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

    const values: { [key: string]: string } = {};
    Object.keys(leanCanvasDefaults).forEach(id => {
      const saved = localStorage.getItem(`lean-${id}`);
      values[id] = saved || leanCanvasDefaults[id];
    });
    return values;
  };

  return (
    <div className="space-y-12">
      {/* Section 3.4 Lean Model Canvas */}
      <div>
        {showTitles && <h2 className="text-2xl font-bold text-teal-700 mb-6">3.4. Lean Model Canvas</h2>}
        {mode === 'visualizacion' ? (
          <div>
            {Object.entries(loadLeanCanvasValues()).map(([key, value]) => (
              <div key={key} className="mb-4">
                <h4 className="font-bold text-teal-700">{key}</h4>
                <p className="text-gray-700">{value}</p>
              </div>
            ))}
          </div>
        ) : (
          <form>
            {Object.keys(loadLeanCanvasValues()).map(key => (
              <div key={key} className="mb-4">
                <label htmlFor={key} className="block font-bold text-teal-700">
                  {key}
                </label>
                <input
                  id={key}
                  name={key}
                  type="text"
                  defaultValue={loadLeanCanvasValues()[key]}
                  className="w-full border border-gray-300 rounded-md p-2"
                />
              </div>
            ))}
          </form>
        )}
      </div>

      {/* Section 3.5 OKR */}
      <div>
        {showTitles && <h2 className="text-2xl font-bold text-teal-700 mb-6">3.5. Establecimiento de Objetivos y Resultados Clave (OKR)</h2>}
        {mode === 'entrada' ? (
          <form>
            <div className="mb-4">
              <label htmlFor="okr-objective" className="block font-bold text-teal-700">
                Objetivo
              </label>
              <input
                id="okr-objective"
                name="okr-objective"
                type="text"
                className="w-full border border-gray-300 rounded-md p-2"
              />
            </div>
            <div className="mb-4">
              <label htmlFor="okr-key-results" className="block font-bold text-teal-700">
                Resultados Clave
              </label>
              <textarea
                id="okr-key-results"
                name="okr-key-results"
                className="w-full border border-gray-300 rounded-md p-2"
                rows={4}
              />
            </div>
          </form>
        ) : (
          <div>
            <h4 className="font-bold text-teal-700">Objetivo:</h4>
            <p className="text-gray-700">[Insertar objetivo aquí]</p>
            <h4 className="font-bold text-teal-700 mt-4">Resultados Clave:</h4>
            <ul className="list-disc list-inside text-gray-700">
              <li>[Resultado clave 1]</li>
              <li>[Resultado clave 2]</li>
              <li>[Resultado clave 3]</li>
            </ul>
          </div>
        )}
      </div>

      {/* Section 3.7 Análisis de la Competencia */}
      <div>
        {showTitles && <h2 className="text-2xl font-bold text-teal-700 mb-6">3.7. Análisis de la Competencia</h2>}
        {mode === 'visualizacion' ? (
          <div className="space-y-8">
            {section_3_7_subsections.map(subsection => (
              <div key={subsection.id} className="border border-teal-300 rounded-lg p-4 bg-white shadow-sm">
                <h4 className="text-lg font-bold text-teal-700 mb-2">{subsection.title}</h4>
                <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-line">{subsection.defaultValue}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-8">
            {section_3_7_subsections.map(subsection => (
              <div key={subsection.id} className="border border-teal-300 rounded-lg p-4 bg-white shadow-sm">
                <h4 className="text-lg font-bold text-teal-700 mb-2">{subsection.title}</h4>
                <p className="text-rose-500 text-sm mb-4 italic">{subsection.guide}</p>
                <textarea
                  className="w-full bg-gray-50 p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  rows={6}
                  value={section_3_7_values[subsection.id]}
                  onChange={(e) => handleSection_3_7_Change(subsection.id, e.target.value)}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Section 3.8 Factores Clave de Éxito */}
      <div>
        {showTitles && <h2 className="text-2xl font-bold text-teal-700 mb-6">3.8. Factores Clave de Éxito</h2>}
        {mode === 'visualizacion' ? (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {section_3_8_factors.map((factor, index) => (
                <span
                  key={index}
                  className="bg-blue-50 text-blue-800 rounded-md px-3 py-2 mb-2 inline-block"
                >
                  {index + 1}. {factor}
                </span>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-rose-500 italic text-sm">
              Los factores claves de éxito son aquellos atributos o características de nuestro producto/servicio que satisfacen las expectativas de nuestros clientes.
            </p>
            <textarea
              className="w-full bg-gray-50 p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500"
              rows={8}
              defaultValue={section_3_8_factors.map((factor, index) => `${index + 1}. ${factor}`).join('\n')}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Section_3B;