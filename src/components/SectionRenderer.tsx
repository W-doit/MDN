import React from "react";
import Section_1 from "./Section_1";
import Section_2 from "./Section_2";
import Section_3A from "./Section_3A";
import Section_3B from "./Section_3B";
import Section_4 from "./Section_4";
import Section_5 from "./Section_5";
import Section_6 from "./Section_6";
import Section_7 from "./Section_7";
import Section_8 from "./Section_8";
import WelcomeScreen from "./WelcomeScreen";
import Section_3_7_Output from './Section_3_7_Output';
import Section_3_7_Inputs from './Section_3_7_Inputs';
import Section_3_8_Output from './Section_3_8_Output';
import Section_3_8_Inputs from './Section_3_8_Inputs';

interface SectionRendererProps {
  section: string;
  mode: 'entrada' | 'visualizacion';
}

const SectionRenderer: React.FC<SectionRendererProps> = ({ section, mode }) => {
  const loadBMCValues = () => {
    const leanCanvasDefaults: Record<string, string> = {
      segmentosClientes: "Default value for segmentosClientes",
      propuestaValor: "Default value for propuestaValor",
      canales: "Default value for canales",
      relacionClientes: "Default value for relacionClientes",
      flujoIngresos: "Default value for flujoIngresos",
      recursosClave: "Default value for recursosClave",
      actividadesClave: "Default value for actividadesClave",
      sociosClave: "Default value for sociosClave",
      estructuraCostes: "Default value for estructuraCostes",
    };

    const values: { [key: string]: string } = {};
    Object.keys(leanCanvasDefaults).forEach(id => {
      const saved = localStorage.getItem(`lean-${id}`);
      values[id] = saved || leanCanvasDefaults[id];
    });
    return values;
  };

  if (!section) {
    return <div className="text-gray-500">Selecciona una sección en la barra lateral.</div>;
  }

  // Render FASE 1 - Show sections 1, 2, and 3A together
  if (section === "fase1" || section === "1") {
    return (
      <div className="space-y-12">
        <div>
          <h2 className="text-2xl font-bold text-teal-700 mb-6 border-b pb-2">FASE 1: DISEÑO DEL MODELO DE NEGOCIO</h2>
        </div>
        
        {/* Section 1 */}
        <div id="section-1">
          <Section_1 mode={mode} showTitles={true} />
        </div>

        {/* Section 2 */}
        <div id="section-2">
          <Section_2 mode={mode} />
        </div>

        {/* Section 3A (includes 3.1, 3.4, 3.5) */}
        <div id="section-3a">
          <Section_3A mode={mode} />
        </div>
      </div>
    );
  }

  // Render phase content (multiple sections together)
  if (section === "fase2") {
    return (
      <div className="space-y-12">
        <div>
          <h2 className="text-2xl font-bold text-teal-700 mb-6 border-b pb-2">FASE 2: VALIDACIÓN DEL MODELO DE NEGOCIO</h2>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-teal-600 mb-4">3.6. Validación del Modelo de Negocio por nuestros arquetipos de clientes</h3>
          {mode === 'visualizacion' ? (
            <div className="text-gray-500">Validation Output Placeholder</div>
          ) : (
            <div className="text-gray-500">Validation Section Placeholder</div>
          )}
        </div>
        <div>
          <h3 className="text-xl font-semibold text-teal-600 mb-4">3.7. Análisis de la Competencia</h3>
          {mode === 'visualizacion' ? <Section_3_7_Output /> : <Section_3_7_Inputs />}
        </div>
        <div>
          <h3 className="text-xl font-semibold text-teal-600 mb-4">3.8. Factores clave de éxito</h3>
          {mode === 'visualizacion' ? <Section_3_8_Output /> : <Section_3_8_Inputs />}
        </div>
        <div>
          <h3 className="text-xl font-semibold text-teal-600 mb-4">3.9. Desarrollo del Lean Marketing Plan</h3>
          {/* Aquí puedes agregar el contenido de la sección 3.9 */}
        </div>
      </div>
    );
  }

  if (section === "fase3" || section === "4") {
    return (
      <div className="space-y-12">
        <div id="fase3">
          <h2 className="text-2xl font-bold text-teal-700 mb-6 border-b pb-2">FASE 3: REALIZACIÓN DE LOS PLANES ESTRATÉGICOS</h2>
        </div>
        
        {/* Section 4 */}
        <div id="section-4">
          <Section_4 mode={mode} values={mode === 'visualizacion' ? loadBMCValues() : undefined} />
        </div>
        
        {/* Section 5 */}
        <div id="section-5">
          <Section_5 mode={mode} />
        </div>
        
        {/* Section 6 */}
        <div id="section-6">
          <Section_6 mode={mode} />
        </div>
        
        {/* Section 7 */}
        <div id="section-7">
          <Section_7 mode={mode} />
        </div>
        
        {/* Section 8 */}
        <div id="section-8">
          <Section_8 mode={mode} />
        </div>
      </div>
    );
  }

  // Render specific section components for direct access
  if (section === "2") {
    return <Section_2 mode={mode} />;
  }

  if (section === "3" || section === "3A") {
    return <Section_3A mode={mode} />;
  }

  if (section === "3B") {
    return <Section_3B mode={mode} />;
  }

  if (section === "4") {
    // Render Business Model Canvas
    return (
      <Section_4
        values={mode === "visualizacion" ? undefined : undefined}
      />
    );
  }

  if (section === "3.6") {
    // Render stakeholder map content for section 3.6
    return (
      <div className="space-y-8">
        <h2 className="text-2xl font-bold text-teal-700 mb-6">3.6. Validación del Modelo de Negocio por nuestros arquetipos de clientes</h2>
        
        <div className="text-rose-600 italic text-sm leading-relaxed">
          Esta sección se centra en validar el modelo de negocio a través de la interacción directa con nuestros arquetipos de clientes. 
          El objetivo es confirmar que nuestras hipótesis sobre el problema, la solución y el mercado son correctas antes de invertir 
          más recursos en el desarrollo.
        </div>

        {/* Stakeholder Map Content */}
        <div>
          <h4 className="text-lg font-semibold text-teal-600 mb-4">3.2.2.1. Mapa de Stakeholders</h4>

          {mode === 'visualizacion' ? (
            <div className="bg-white p-6 rounded-lg border">
              <h5 className="text-lg font-semibold text-teal-700 mb-6">Mapa de Stakeholders</h5>

              <div className="grid md:grid-cols-2 gap-8">
                {/* Left: Poder vs Interés Matrix */}
                <div>
                  <h6 className="text-md font-medium text-teal-600 mb-4 text-center">Poder vs Interés</h6>
                  <div className="relative w-full h-[300px] border-2 border-gray-300 rounded-lg bg-gray-50">
                    {/* Quadrant labels */}
                    <div className="absolute top-2 left-2 text-xs font-medium text-gray-600">Alto Poder / Alto Interés</div>
                    <div className="absolute top-2 right-2 text-xs font-medium text-gray-600">Alto Poder / Bajo Interés</div>
                    <div className="absolute bottom-2 left-2 text-xs font-medium text-gray-600">Bajo Poder / Alto Interés</div>
                    <div className="absolute bottom-2 right-2 text-xs font-medium text-gray-600">Bajo Poder / Bajo Interés</div>

                    {/* Grid lines */}
                    <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gray-400" />
                    <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-400" />

                    {/* Axis labels */}
                    <div className="absolute bottom-[-25px] left-1/2 transform -translate-x-1/2 text-sm font-medium text-gray-700">Poder</div>
                    <div className="absolute left-[-25px] top-1/2 transform -translate-y-1/2 -rotate-90 text-sm font-medium text-gray-700">Interés</div>

                    {[
                      { id: 1, poder: 'Bajo', interes: 'Alto', name: 'Clientes finales' },
                      { id: 2, poder: 'Alto', interes: 'Alto', name: 'Talento femenino' },
                      { id: 3, poder: 'Alto', interes: 'Alto', name: 'PM' },
                      { id: 4, poder: 'Medio', interes: 'Medio', name: 'Bootcamps' },
                      { id: 5, poder: 'Alto', interes: 'Alto', name: 'Entidades públicas' },
                      { id: 6, poder: 'Medio', interes: 'Alto', name: 'Asociaciones' },
                      { id: 7, poder: 'Alto', interes: 'Bajo', name: 'Proveedores' },
                      { id: 8, poder: 'Alto', interes: 'Alto', name: 'Inversores' },
                      { id: 9, poder: 'Bajo', interes: 'Bajo', name: 'Competidores' }
                    ].map(s => {
                      const x = s.poder === 'Alto' ? 75 : s.poder === 'Medio' ? 50 : 25;
                      const y = s.interes === 'Alto' ? 25 : s.interes === 'Medio' ? 50 : 75;
                      return (
                        <div key={s.id} style={{ left: `${x}%`, top: `${y}%` }} className="absolute transform -translate-x-1/2 -translate-y-1/2 group">
                          <div className="w-6 h-6 rounded-full bg-teal-600 text-white text-xs flex items-center justify-center shadow-md cursor-pointer hover:scale-110 transition-transform">
                            {s.id}
                          </div>
                          <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-1 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                            {s.name}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Right: Impacto vs Influencia Matrix */}
                <div>
                  <h6 className="text-md font-medium text-teal-600 mb-4 text-center">Impacto vs Influencia</h6>
                  <div className="relative w-full h-[300px] border-2 border-gray-300 rounded-lg bg-gray-50">
                    {/* Quadrant labels */}
                    <div className="absolute top-2 left-2 text-xs font-medium text-gray-600">Alto Impacto / Alta Influencia</div>
                    <div className="absolute top-2 right-2 text-xs font-medium text-gray-600">Alto Impacto / Baja Influencia</div>
                    <div className="absolute bottom-2 left-2 text-xs font-medium text-gray-600">Bajo Impacto / Alta Influencia</div>
                    <div className="absolute bottom-2 right-2 text-xs font-medium text-gray-600">Bajo Impacto / Baja Influencia</div>

                    {/* Grid lines */}
                    <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gray-400" />
                    <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-400" />

                    {/* Axis labels */}
                    <div className="absolute bottom-[-25px] left-1/2 transform -translate-x-1/2 text-sm font-medium text-gray-700">Impacto</div>
                    <div className="absolute left-[-25px] top-1/2 transform -translate-y-1/2 -rotate-90 text-sm font-medium text-gray-700">Influencia</div>

                    {[
                      { id: 1, impacto: 'Alto', influencia: 'Alta', name: 'Clientes finales' },
                      { id: 2, impacto: 'Alto', influencia: 'Alta', name: 'Talento femenino' },
                      { id: 3, impacto: 'Alto', influencia: 'Alta', name: 'PM' },
                      { id: 4, impacto: 'Medio', influencia: 'Medio', name: 'Bootcamps' },
                      { id: 5, impacto: 'Alto', influencia: 'Alto', name: 'Entidades públicas' },
                      { id: 6, impacto: 'Medio', influencia: 'Medio', name: 'Asociaciones' },
                      { id: 7, impacto: 'Medio', influencia: 'Alta', name: 'Proveedores' },
                      { id: 8, impacto: 'Alto', influencia: 'Alta', name: 'Inversores' },
                      { id: 9, impacto: 'Bajo', influencia: 'Medio', name: 'Competidores' }
                    ].map(s => {
                      const x = s.impacto === 'Alto' ? 75 : s.impacto === 'Medio' ? 50 : 25;
                      const y = s.influencia === 'Alta' ? 25 : s.influencia === 'Medio' ? 50 : 75;
                      return (
                        <div key={s.id} style={{ left: `${x}%`, top: `${y}%` }} className="absolute transform -translate-x-1/2 -translate-y-1/2 group">
                          <div className="w-6 h-6 rounded-full bg-indigo-600 text-white text-xs flex items-center justify-center shadow-md cursor-pointer hover:scale-110 transition-transform">
                            {s.id}
                          </div>
                          <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-1 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                            {s.name}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Legend */}
              <div className="mt-6 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-9 gap-2 text-xs">
                {[
                  { id: 1, name: 'Clientes finales' },
                  { id: 2, name: 'Talento femenino' },
                  { id: 3, name: 'PM' },
                  { id: 4, name: 'Bootcamps' },
                  { id: 5, name: 'Entidades públicas' },
                  { id: 6, name: 'Asociaciones' },
                  { id: 7, name: 'Proveedores' },
                  { id: 8, name: 'Inversores' },
                  { id: 9, name: 'Competidores' }
                ].map(s => (
                  <div key={s.id} className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded-full bg-teal-600"></div>
                    <span>{s.id}. {s.name.split(' ')[0]}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            // Editor mode for 3.6
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg mb-4">
                <img src="/mapa_cliente.jpg" alt="Mapa de Stakeholders" className="max-w-full h-auto rounded-lg shadow-sm mb-4" />
                <p className="mb-2 font-medium">Algunos ejemplos de matrices son:</p>
                <img src="/mapa_cliente2.jpg" alt="Ejemplo matrices" className="max-w-full h-auto rounded-lg shadow-sm" />
              </div>

              <div className="bg-white p-4 rounded-lg border">
                <div className="text-sm text-gray-700 mb-3">
                  Añade o edita los stakeholders y sus atributos. Los valores de <strong>Poder</strong> e <strong>Impacto</strong> se rellenan por defecto según heurísticas, pero puedes editarlos para situarlos en la matriz.
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm table-auto border-collapse">
                    <thead>
                      <tr className="text-left text-xs text-gray-600">
                        <th className="pb-2">#</th>
                        <th className="pb-2">Stakeholder</th>
                        <th className="pb-2">Tipo</th>
                        <th className="pb-2">Interés</th>
                        <th className="pb-2">Influencia</th>
                        <th className="pb-2">Poder</th>
                        <th className="pb-2">Impacto</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        {
                          id: 1,
                          name: 'Clientes finales (autónomos, asociaciones, microempresas, colectivos locales)',
                          tipo: 'Externo – Primario',
                          interes: 'Alto',
                          influencia: 'Baja (individualmente) / Alta (colectivamente)',
                          poder: 'Bajo',
                          impacto: 'Alto'
                        },
                        {
                          id: 2,
                          name: 'Talento femenino y no binario (desarrolladoras, data scientists, diseñadoras UX/UI)',
                          tipo: 'Interno – Clave',
                          interes: 'Alto',
                          influencia: 'Alta',
                          poder: 'Alto',
                          impacto: 'Alto'
                        },
                        {
                          id: 3,
                          name: 'PM',
                          tipo: 'Interno – Clave',
                          interes: 'Alto',
                          influencia: 'Alta',
                          poder: 'Alto',
                          impacto: 'Alto'
                        },
                        {
                          id: 4,
                          name: 'Bootcamps inclusivos y mentores (ej. CodeOp)',
                          tipo: 'Externo – Estratégico',
                          interes: 'Medio',
                          influencia: 'Medio',
                          poder: 'Medio',
                          impacto: 'Medio'
                        },
                        {
                          id: 5,
                          name: 'Entidades públicas (Red.es, Ministerio de Trabajo, Ayuntamientos, Cámara de Comercio)',
                          tipo: 'Externo – Institucional',
                          interes: 'Alto',
                          influencia: 'Medio-Alta',
                          poder: 'Alto',
                          impacto: 'Alto'
                        },
                        {
                          id: 6,
                          name: 'Asociaciones y colectivos culturales',
                          tipo: 'Externo – Primario',
                          interes: 'Alto',
                          influencia: 'Medio',
                          poder: 'Medio',
                          impacto: 'Medio'
                        },
                        {
                          id: 7,
                          name: 'Proveedores tecnológicos (Firebase, Google Cloud, herramientas low-code)',
                          tipo: 'Externo – Operativo',
                          interes: 'Bajo',
                          influencia: 'Alta',
                          poder: 'Alto',
                          impacto: 'Medio'
                        },
                        {
                          id: 8,
                          name: 'Inversores / aceleradoras (futuros)',
                          tipo: 'Externo – Financiero',
                          interes: 'Alto',
                          influencia: 'Alta',
                          poder: 'Alto',
                          impacto: 'Alto'
                        },
                        {
                          id: 9,
                          name: 'Competidores indirectos (agencias digitales, SaaS genéricos, freelancers)',
                          tipo: 'Externo – Contextual',
                          interes: 'Bajo',
                          influencia: 'Medio',
                          poder: 'Bajo',
                          impacto: 'Bajo'
                        }
                      ].map(s => (
                        <tr key={s.id} className="align-top border-t">
                          <td className="py-2 pr-4">{s.id}</td>
                          <td className="py-2 pr-4">
                            <input className="w-full px-2 py-1 border rounded" value={s.name} readOnly />
                          </td>
                          <td className="py-2 pr-4">
                            <input className="w-full px-2 py-1 border rounded" value={s.tipo} readOnly />
                          </td>
                          <td className="py-2 pr-4">
                            <input className="w-full px-2 py-1 border rounded" value={s.interes} readOnly />
                          </td>
                          <td className="py-2 pr-4">
                            <input className="w-full px-2 py-1 border rounded" value={s.influencia} readOnly />
                          </td>
                          <td className="py-2 pr-4">
                            <select className="px-2 py-1 border rounded" defaultValue={s.poder}>
                              <option>Alto</option>
                              <option>Medio</option>
                              <option>Bajo</option>
                            </select>
                          </td>
                          <td className="py-2 pr-4">
                            <select className="px-2 py-1 border rounded" defaultValue={s.impacto}>
                              <option>Alto</option>
                              <option>Medio</option>
                              <option>Bajo</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (section === "3.2.2.2") {
    // Render buyer persona content for section 3.2.2.2
    return (
      <div className="space-y-8">
        <h2 className="text-2xl font-bold text-teal-700 mb-6">3.2.2.2. Buyer Persona</h2>
        
        <div className="text-rose-600 italic text-sm leading-relaxed">
          Las buyer personas son representaciones ficticias pero realistas de nuestros clientes ideales. 
          Nos ayudan a entender mejor sus necesidades, comportamientos, motivaciones y cómo toman decisiones de compra.
        </div>

        {/* Buyer Persona Content */}
        <div>
          {mode === 'visualizacion' ? (
            <div className="bg-white p-6 rounded-lg border">
              <h5 className="text-lg font-semibold text-teal-700 mb-6">Buyer Personas</h5>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  {
                    id: 1,
                    name: 'Laura',
                    role: 'Emprendedora Social',
                    age: 35,
                    location: 'Madrid',
                    goals: ['Crear impacto social', 'Escalar su negocio', 'Conectar con talento diverso'],
                    challenges: ['Acceso a talento tech', 'Validación de producto', 'Financiación'],
                    motivations: ['Impacto social', 'Crecimiento profesional', 'Reconocimiento'],
                    preferredChannels: ['Redes sociales', 'Eventos networking', 'Recomendaciones']
                  },
                  {
                    id: 2,
                    name: 'Javier',
                    role: 'Director de Innovación',
                    age: 42,
                    location: 'Barcelona',
                    goals: ['Digitalizar procesos', 'Atraer talento diverso', 'Mejorar la inclusión'],
                    challenges: ['Resistencia al cambio', 'Presupuesto limitado', 'Falta de expertise interno'],
                    motivations: ['Eficiencia operativa', 'Reputación corporativa', 'Cumplimiento normativo'],
                    preferredChannels: ['LinkedIn', 'Conferencias sectoriales', 'Consultores externos']
                  }
                ].map(persona => (
                  <div key={persona.id} className="bg-gradient-to-br from-teal-50 to-teal-100 p-6 rounded-lg border border-teal-200">
                    <div className="text-center mb-4">
                      <div className="w-16 h-16 bg-teal-600 rounded-full mx-auto mb-3 flex items-center justify-center">
                        <span className="text-white font-bold text-xl">{persona.name.charAt(0)}</span>
                      </div>
                      <h6 className="font-semibold text-teal-700">{persona.name}</h6>
                      <p className="text-sm text-gray-600">{persona.role}</p>
                      <p className="text-xs text-gray-500">{persona.age} años, {persona.location}</p>
                    </div>

                    <div className="space-y-3 text-sm">
                      <div>
                        <span className="font-medium text-teal-600">Objetivos:</span>
                        <ul className="list-disc list-inside mt-1 text-gray-700">
                          {persona.goals.map((goal, idx) => (
                            <li key={idx}>{goal}</li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <span className="font-medium text-teal-600">Desafíos:</span>
                        <ul className="list-disc list-inside mt-1 text-gray-700">
                          {persona.challenges.map((challenge, idx) => (
                            <li key={idx}>{challenge}</li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <span className="font-medium text-teal-600">Motivaciones:</span>
                        <ul className="list-disc list-inside mt-1 text-gray-700">
                          {persona.motivations.map((motivation, idx) => (
                            <li key={idx}>{motivation}</li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <span className="font-medium text-teal-600">Canales preferidos:</span>
                        <ul className="list-disc list-inside mt-1 text-gray-700">
                          {persona.preferredChannels.map((channel, idx) => (
                            <li key={idx}>{channel}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Diagram visualization */}
              <div className="mt-8">
                <h6 className="text-md font-medium text-teal-600 mb-4 text-center">Diagrama de Buyer Personas</h6>
                <div className="relative w-full h-[400px] border-2 border-gray-300 rounded-lg bg-gray-50">
                  {/* Central person icon */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div className="w-20 h-20 bg-teal-600 rounded-full flex items-center justify-center shadow-lg">
                      <span className="text-white text-2xl">👤</span>
                    </div>
                    <div className="text-center mt-2">
                      <div className="text-sm font-medium text-teal-700">Buyer Persona</div>
                    </div>
                  </div>

                  {/* Surrounding elements */}
                  {[
                    { angle: 0, distance: 120, label: 'Demografía', icon: '📊' },
                    { angle: 60, distance: 120, label: 'Comportamiento', icon: '🎯' },
                    { angle: 120, distance: 120, label: 'Motivaciones', icon: '💡' },
                    { angle: 180, distance: 120, label: 'Desafíos', icon: '⚠️' },
                    { angle: 240, distance: 120, label: 'Objetivos', icon: '🎯' },
                    { angle: 300, distance: 120, label: 'Canales', icon: '📱' }
                  ].map((element, idx) => {
                    const radian = (element.angle * Math.PI) / 180;
                    const x = Math.cos(radian) * element.distance;
                    const y = Math.sin(radian) * element.distance;
                    return (
                      <div key={idx} style={{ left: `calc(50% + ${x}px)`, top: `calc(50% + ${y}px)` }} className="absolute transform -translate-x-1/2 -translate-y-1/2">
                        <div className="w-12 h-12 bg-white border-2 border-teal-400 rounded-full flex items-center justify-center shadow-md">
                          <span className="text-lg">{element.icon}</span>
                        </div>
                        <div className="text-center mt-1">
                          <div className="text-xs font-medium text-teal-700 whitespace-nowrap">{element.label}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            // Editor mode for buyer personas
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg mb-4">
                <img src="/buyer_persona.jpg" alt="Buyer Persona Template" className="max-w-full h-auto rounded-lg shadow-sm" />
              </div>

              <div className="bg-white p-4 rounded-lg border">
                <div className="text-sm text-gray-700 mb-3">
                  Crea y edita tus buyer personas. Cada persona representa un segmento clave de tu mercado objetivo.
                </div>

                <div className="space-y-6">
                  {[
                    {
                      id: 1,
                      name: 'Laura',
                      role: 'Emprendedora Social',
                      age: 35,
                      location: 'Madrid',
                      goals: ['Crear impacto social', 'Escalar su negocio', 'Conectar con talento diverso'],
                      challenges: ['Acceso a talento tech', 'Validación de producto', 'Financiación'],
                      motivations: ['Impacto social', 'Crecimiento profesional', 'Reconocimiento'],
                      preferredChannels: ['Redes sociales', 'Eventos networking', 'Recomendaciones']
                    },
                    {
                      id: 2,
                      name: 'Javier',
                      role: 'Director de Innovación',
                      age: 42,
                      location: 'Barcelona',
                      goals: ['Digitalizar procesos', 'Atraer talento diverso', 'Mejorar la inclusión'],
                      challenges: ['Resistencia al cambio', 'Presupuesto limitado', 'Falta de expertise interno'],
                      motivations: ['Eficiencia operativa', 'Reputación corporativa', 'Cumplimiento normativo'],
                      preferredChannels: ['LinkedIn', 'Conferencias sectoriales', 'Consultores externos']
                    }
                  ].map(persona => (
                    <div key={persona.id} className="border rounded-lg p-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
                          <input className="w-full px-3 py-2 border rounded" defaultValue={persona.name} />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Rol</label>
                          <input className="w-full px-3 py-2 border rounded" defaultValue={persona.role} />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Edad</label>
                          <input className="w-full px-3 py-2 border rounded" type="number" defaultValue={persona.age} />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Ubicación</label>
                          <input className="w-full px-3 py-2 border rounded" defaultValue={persona.location} />
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Objetivos</label>
                          <textarea className="w-full px-3 py-2 border rounded" rows={2} defaultValue={persona.goals.join('\n')} />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Desafíos</label>
                          <textarea className="w-full px-3 py-2 border rounded" rows={2} defaultValue={persona.challenges.join('\n')} />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Motivaciones</label>
                          <textarea className="w-full px-3 py-2 border rounded" rows={2} defaultValue={persona.motivations.join('\n')} />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Canales preferidos</label>
                          <textarea className="w-full px-3 py-2 border rounded" rows={2} defaultValue={persona.preferredChannels.join('\n')} />
                        </div>
                      </div>
                    </div>
                  ))}

                  <button className="w-full bg-teal-600 text-white py-2 px-4 rounded hover:bg-teal-700 transition-colors">
                    + Añadir Buyer Persona
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (section === "9") {
    return (
      <div className="space-y-8">
        <h2 className="text-2xl font-bold text-teal-700 mb-6">9. PLAN ECONÓMICO-FINANCIERO</h2>
        <div className="text-rose-600 italic text-sm leading-relaxed">
          Realizar las siguientes proyecciones en base a los datos obtenidos con la ayuda de algunos de los BP financieros de EOI Previsión de tesorería.
          Cuenta de pérdidas y Ganancias.
          Balance de resultados.
          Se realizará una estimación de ventas y gastos en el caso de aún no se haya realizado el negocio y esté en fase de proyecto, en caso contrario, los datos que figuren en la contabilidad de la empresa.
          Se analizarán también los siguientes datos:
          Análisis de inversiones y como se va a obtener la financiación para realizarla.
          Tipo de financiación, tipos de interés y plazo de devolución.

          Se realizarán las métricas correspondientes a los resultados financieros incluyendo al menos los siguientes datos:
          Plazo de cobros y pagos.
          Punto de equilibrio.
          Calidad de la deuda.
          Apalancamiento financiero.
          Rentabilidad.
          Prueba ácida.
          Día de cobros.
          Días de pagos a proveedores.
          ROA.
          ROE.
          Otras de interés
        </div>

        {/* Financial Plan Content */}
        <div>
          {mode === 'visualizacion' ? (
            <div className="bg-white p-6 rounded-lg border">
              <h5 className="text-lg font-semibold text-teal-700 mb-6">Plan Económico-Financiero</h5>
              <div className="grid md:grid-cols-2 gap-8">
                {/* Financial Projections */}
                <div>
                  <h6 className="text-md font-medium text-teal-600 mb-4">Proyecciones Financieras</h6>
                  <div className="space-y-4">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h6 className="font-medium text-gray-800 mb-2">Cuenta de Pérdidas y Ganancias</h6>
                      <p className="text-sm text-gray-600">Proyección de ingresos y gastos operativos</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h6 className="font-medium text-gray-800 mb-2">Balance de Resultados</h6>
                      <p className="text-sm text-gray-600">Estado financiero general de la empresa</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h6 className="font-medium text-gray-800 mb-2">Previsión de Tesorería</h6>
                      <p className="text-sm text-gray-600">Flujo de caja proyectado</p>
                    </div>
                  </div>
                </div>

                {/* Investment and Financing Analysis */}
                <div>
                  <h6 className="text-md font-medium text-teal-600 mb-4">Análisis de Inversiones y Financiación</h6>
                  <div className="space-y-4">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h6 className="font-medium text-gray-800 mb-2">Análisis de Inversiones</h6>
                      <p className="text-sm text-gray-600">Evaluación de inversiones necesarias</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h6 className="font-medium text-gray-800 mb-2">Fuentes de Financiación</h6>
                      <p className="text-sm text-gray-600">Cómo obtener la financiación requerida</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h6 className="font-medium text-gray-800 mb-2">Condiciones Financieras</h6>
                      <p className="text-sm text-gray-600">Tipos de interés y plazos de devolución</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Financial Metrics */}
              <div className="mt-8">
                <h6 className="text-md font-medium text-teal-600 mb-4">Métricas Financieras</h6>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {["Plazo de cobros y pagos", "Punto de equilibrio", "Calidad de la deuda", "Apalancamiento financiero", "Rentabilidad", "Prueba ácida", "Día de cobros", "Días de pagos a proveedores", "ROA", "ROE"].map((metric, idx) => (
                    <div key={idx} className="bg-teal-50 p-3 rounded-lg border border-teal-200">
                      <div className="text-sm font-medium text-teal-700">{metric}</div>
                      <div className="text-xs text-gray-600 mt-1">Pendiente de cálculo</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Business Configuration Summary */}
              <div className="mt-8">
                <h6 className="text-md font-medium text-teal-600 mb-4">Configuración del Negocio</h6>
                <div className="bg-gradient-to-r from-teal-50 to-blue-50 p-6 rounded-lg border border-teal-200">
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-teal-700">Forma jurídica:</span>
                      <div className="text-gray-800">Empresario Individual (Reg. General)</div>
                    </div>
                    <div>
                      <span className="font-medium text-teal-700">Año inicial:</span>
                      <div className="text-gray-800">2025</div>
                    </div>
                    <div>
                      <span className="font-medium text-teal-700">Mes inicio:</span>
                      <div className="text-gray-800">Enero</div>
                    </div>
                    <div>
                      <span className="font-medium text-teal-700">IVA aplicado:</span>
                      <div className="text-gray-800">21%</div>
                    </div>
                    <div>
                      <span className="font-medium text-teal-700">IRPF:</span>
                      <div className="text-gray-800">20%</div>
                    </div>
                    <div>
                      <span className="font-medium text-teal-700">Inflación prevista:</span>
                      <div className="text-gray-800">4%</div>
                    </div>
                    <div>
                      <span className="font-medium text-teal-700">Tesorería mínima:</span>
                      <div className="text-gray-800">1.000 €</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Investment and Financing Summary */}
              <div className="mt-8">
                <h6 className="text-md font-medium text-teal-600 mb-4">Resumen de Inversiones vs Financiación</h6>
                <div className="bg-white border rounded-lg overflow-hidden mb-6">
                  <table className="w-full text-sm">
                    <thead className="bg-teal-50">
                      <tr>
                        <th className="px-4 py-3 text-left font-medium text-teal-700">Concepto</th>
                        <th className="px-4 py-3 text-right font-medium text-teal-700">Importe (€)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      <tr>
                        <td className="px-4 py-3 font-medium text-gray-800">Inversiones en activos no corrientes</td>
                        <td className="px-4 py-3 text-right text-gray-800">3.000</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 text-gray-600 pl-8">• Equipos informáticos</td>
                        <td className="px-4 py-3 text-right text-gray-600">3.000</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium text-gray-800">Inversiones en activos corrientes</td>
                        <td className="px-4 py-3 text-right text-gray-800">1.200</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 text-gray-600 pl-8">• Tesorería inicial</td>
                        <td className="px-4 py-3 text-right text-gray-600">1.200</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium text-gray-800">Gastos iniciales</td>
                        <td className="px-4 py-3 text-right text-gray-800">0</td>
                      </tr>
                      <tr className="bg-teal-50">
                        <td className="px-4 py-3 font-bold text-teal-700">TOTAL INVERSIONES</td>
                        <td className="px-4 py-3 text-right font-bold text-teal-700">4.200</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium text-gray-800">Financiación propia</td>
                        <td className="px-4 py-3 text-right text-gray-800">3.000</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 text-gray-600 pl-8">• Fondo social / aportación inicial</td>
                        <td className="px-4 py-3 text-right text-gray-600">3.000</td>
                      </tr>
                      <tr className="bg-red-50">
                        <td className="px-4 py-3 font-bold text-red-700">FINANCIACIÓN NECESARIA</td>
                        <td className="px-4 py-3 text-right font-bold text-red-700">1.200</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ) : (
            // Editor mode for financial plan
            <div className="space-y-4">
              <div className="bg-white p-4 rounded-lg border">
                <div className="text-sm text-gray-700 mb-3">
                  Completa las proyecciones financieras y métricas correspondientes. Utiliza datos reales de contabilidad si el negocio ya está operativo, o estimaciones si está en fase de proyecto.
                </div>

                <div className="space-y-6">
                  {/* Financial Projections */}
                  <div className="border rounded-lg p-4">
                    <h6 className="font-medium text-teal-700 mb-3">Proyecciones Financieras</h6>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Cuenta de Pérdidas y Ganancias</label>
                        <textarea className="w-full px-3 py-2 border rounded" rows={3} placeholder="Describe las proyecciones de ingresos y gastos..." />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Balance de Resultados</label>
                        <textarea className="w-full px-3 py-2 border rounded" rows={3} placeholder="Estado financiero general..." />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Previsión de Tesorería</label>
                        <textarea className="w-full px-3 py-2 border rounded" rows={3} placeholder="Flujo de caja proyectado..." />
                      </div>
                    </div>
                  </div>

                  {/* Investment and Financing */}
                  <div className="border rounded-lg p-4">
                    <h6 className="font-medium text-teal-700 mb-3">Análisis de Inversiones y Financiación</h6>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Análisis de Inversiones</label>
                        <textarea className="w-full px-3 py-2 border rounded" rows={3} placeholder="Describe las inversiones necesarias..." />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Fuentes de Financiación</label>
                        <textarea className="w-full px-3 py-2 border rounded" rows={3} placeholder="Cómo obtener la financiación..." />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Tipo de Financiación</label>
                        <input className="w-full px-3 py-2 border rounded" placeholder="Ej: Préstamo bancario, capital riesgo..." />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Condiciones (Interés y Plazo)</label>
                        <input className="w-full px-3 py-2 border rounded" placeholder="Tipos de interés y plazo de devolución..." />
                      </div>
                    </div>
                  </div>

                  {/* Financial Metrics */}
                  <div className="border rounded-lg p-4">
                    <h6 className="font-medium text-teal-700 mb-3">Métricas Financieras</h6>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {[
                        { label: 'Plazo de cobros y pagos', placeholder: 'Días promedio...' },
                        { label: 'Punto de equilibrio', placeholder: 'Unidades/mes...' },
                        { label: 'Calidad de la deuda', placeholder: 'Ratio deuda...' },
                        { label: 'Apalancamiento financiero', placeholder: 'Ratio apalancamiento...' },
                        { label: 'Rentabilidad', placeholder: 'Porcentaje...' },
                        { label: 'Prueba ácida', placeholder: 'Ratio prueba ácida...' },
                        { label: 'Día de cobros', placeholder: 'Días promedio...' },
                        { label: 'Días de pagos a proveedores', placeholder: 'Días promedio...' },
                        { label: 'ROA', placeholder: 'Retorno sobre activos...' },
                        { label: 'ROE', placeholder: 'Retorno sobre capital...' }
                      ].map((metric, idx) => (
                        <div key={idx}>
                          <label className="block text-sm font-medium text-gray-700 mb-1">{metric.label}</label>
                          <input className="w-full px-3 py-2 border rounded" placeholder={metric.placeholder} />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border rounded-lg p-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Otras métricas de interés</label>
                    <textarea className="w-full px-3 py-2 border rounded" rows={3} placeholder="Añade cualquier otra métrica financiera relevante..." />
                  </div>

                  {/* Human Resources and Fixed Costs Section */}
                  <div className="border rounded-lg p-4">
                    <h6 className="font-medium text-teal-700 mb-3">Recursos Humanos y Costes Fijos (Año 0)</h6>
                    <div className="space-y-4">
                      <div>
                        <h6 className="text-sm font-medium text-gray-700 mb-2">Recursos humanos</h6>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ml-4">
                          <div>
                            <label className="block text-sm text-gray-600 mb-1">Número de socios/gestores</label>
                            <input className="w-full px-3 py-2 border rounded" type="number" defaultValue={1} />
                          </div>
                          <div>
                            <label className="block text-sm text-gray-600 mb-1">Seguridad Social mensual por socio (€)</label>
                            <input className="w-full px-3 py-2 border rounded" type="number" defaultValue={86} />
                          </div>
                        </div>
                      </div>

                      <div>
                        <h6 className="text-sm font-medium text-gray-700 mb-2">Costes fijos mensuales</h6>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ml-4">
                          <div>
                            <label className="block text-sm text-gray-600 mb-1">Asesoría y profesionales (€)</label>
                            <input className="w-full px-3 py-2 border rounded" type="number" defaultValue={80} />
                          </div>
                          <div>
                            <label className="block text-sm text-gray-600 mb-1">Telefonía / Internet (€)</label>
                            <input className="w-full px-3 py-2 border rounded" type="number" defaultValue={40} />
                          </div>
                          <div>
                            <label className="block text-sm text-gray-600 mb-1">Alojamiento y servicios web (€)</label>
                            <input className="w-full px-3 py-2 border rounded" type="number" defaultValue={100} />
                          </div>
                          <div>
                            <label className="block text-sm text-gray-600 mb-1">Mantenimiento y reparaciones (€)</label>
                            <input className="w-full px-3 py-2 border rounded" type="number" defaultValue={30} />
                          </div>
                          <div>
                            <label className="block text-sm text-gray-600 mb-1">Otros gastos imprevistos (€)</label>
                            <input className="w-full px-3 py-2 border rounded" type="number" defaultValue={19} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (section === "5") {
    return mode === 'visualizacion' ? <Section_5 /> : <Section_5 />;
  }

  if (section === "5.1") {
    return (
      <div>
        <h3 className="text-xl font-semibold text-teal-600 mb-4">5.1. Mapa de Procesos</h3>
        {mode === 'visualizacion' ? (
          <div className="p-6 bg-gray-50 rounded shadow-md">
            <p className="text-gray-700">
              1. Detección de necesidades: entrevistas con asociaciones/autónomos para identificar pain points.<br />
              2. Validación: MVP rápido + prueba gratuita con colectivo.<br />
              3. Desarrollo: app personalizada (low-code), 100% móvil, simple.<br />
              4. Entrega y formación: instalación + acompañamiento humano (CEO o freelancer).<br />
              5. Soporte postventa: WhatsApp/email durante primeros 30 días.<br />
              6. Escalabilidad: si funciona, repetir modelo con nuevos grupos o automatizar parte del proceso.
            </p>
          </div>
        ) : (
          <Section_5 />
        )}
      </div>
    );
  }

  if (section === "5.2") {
    return (
      <div>
        <h3 className="text-xl font-semibold text-teal-600 mb-4">5.2. Desarrollo del Plan de Operaciones</h3>
        {mode === 'visualizacion' ? <Section_5 /> : <Section_5 />}
      </div>
    );
  }

  if (section === "3.7") {
    return (
      <div>
        <h3 className="text-xl font-semibold text-teal-600 mb-4">3.7. Análisis de la Competencia</h3>
        {mode === 'visualizacion' ? <Section_3_7_Output /> : <Section_3_7_Inputs />}
      </div>
    );
  }

  if (section === "5.2.1") {
    return (
      <div>
        <h3 className="text-xl font-semibold text-teal-600 mb-4">5.2.1. Plan anual de trabajos</h3>
        {mode === 'visualizacion' ? (
          <div className="p-6 bg-gray-50 rounded shadow-md">
            <p className="text-gray-700">
              Q1: Lanzar MVP registro jornada + gestión coros.<br />
              Q2: Validar con 10 clientes piloto. Recoger feedback.<br />
              Q3: Ajustar apps. Iniciar Kit Digital.<br />
              Q4: Escalar a 30+ clientes. Incorporar primeras desarrolladoras.
            </p>
          </div>
        ) : (
          <Section_5 />
        )}
      </div>
    );
  }

  if (section === "5.2.2") {
    return (
      <div>
        <h3 className="text-xl font-semibold text-teal-600 mb-4">5.2.2. Ingeniería y desarrollo del producto</h3>
        {mode === 'visualizacion' ? (
          <div className="p-6 bg-gray-50 rounded shadow-md">
            <p className="text-gray-700">
              Usamos herramientas low-code como Bubble o Adalo para desarrollar apps rápidamente. Backend: Firebase. Diseño: Figma. Metodología ágil (sprints de 1–2 semanas). Prototipo en 3 días, MVP en 7. Validación continua con cliente.
            </p>
          </div>
        ) : (
          <Section_5 />
        )}
      </div>
    );
  }

  if (section === "5.2.3") {
    return (
      <div>
        <h3 className="text-xl font-semibold text-teal-600 mb-4">5.2.3. Proveedores</h3>
        {mode === 'visualizacion' ? (
          <div className="p-6 bg-gray-50 rounded shadow-md">
            <p className="text-gray-700">
              • Google Cloud / Firebase: hosting y base de datos.<br />
              • Figma: diseño UX/UI.<br />
              • Holded: facturación.<br />
              • Freelancers (CodeOp): desarrollo técnico.<br />
              • Asesoría fiscal: gestión contable.
            </p>
          </div>
        ) : (
          <Section_5 />
        )}
      </div>
    );
  }

  if (section === "5.2.4") {
    return (
      <div>
        <h3 className="text-xl font-semibold text-teal-600 mb-4">5.2.4. Sistema de aprovisionamiento</h3>
        {mode === 'visualizacion' ? (
          <div className="p-6 bg-gray-50 rounded shadow-md">
            <p className="text-gray-700">
              No hay inventario físico. El talento freelance se contrata solo cuando hay proyecto confirmado (just-in-time). Las herramientas SaaS son suscripciones mensuales.
            </p>
          </div>
        ) : (
          <Section_5 />
        )}
      </div>
    );
  }

  if (section === "5.2.5") {
    return (
      <div>
        <h3 className="text-xl font-semibold text-teal-600 mb-4">5.2.5. Sistema de fabricación</h3>
        {mode === 'visualizacion' ? (
          <div className="p-6 bg-gray-50 rounded shadow-md">
            <p className="text-gray-700">
              1. Escucha activa → 2. Prototipo in Figma → 3. Desarrollo en low-code → 4. Prueba con cliente → 5. Entrega + formación → 6. Soporte inicial. Todo en 7–10 días.
            </p>
          </div>
        ) : (
          <Section_5 />
        )}
      </div>
    );
  }

  if (section === "5.2.6") {
    return (
      <div>
        <h3 className="text-xl font-semibold text-teal-600 mb-4">5.2.6. Sistema de almacenamiento</h3>
        {mode === 'visualizacion' ? (
          <div className="p-6 bg-gray-50 rounded shadow-md">
            <p className="text-gray-700">
              Almacenamiento 100% en la nube (Firebase). Coste incluido en suscripción (~100 €/mes). Escalable automáticamente.
            </p>
          </div>
        ) : (
          <Section_5 />
        )}
      </div>
    );
  }

  if (section === "5.2.7") {
    return (
      <div>
        <h3 className="text-xl font-semibold text-teal-600 mb-4">5.2.7. Logística</h3>
        {mode === 'visualizacion' ? (
          <div className="p-6 bg-gray-50 rounded shadow-md">
            <p className="text-gray-700">
              No hay logística física. Distribución digital: enlace de descarga, Play Store, App Store o PWA.
            </p>
          </div>
        ) : (
          <Section_5 />
        )}
      </div>
    );
  }

  if (section === "5.2.8") {
    return (
      <div>
        <h3 className="text-xl font-semibold text-teal-600 mb-4">5.2.8. Servicio postventa y garantías</h3>
        {mode === 'visualizacion' ? (
          <div className="p-6 bg-gray-50 rounded shadow-md">
            <p className="text-gray-700">
              • Soporte incluido: 30 días gratis tras entrega.<br />
              • Tiempo de respuesta: &lt; 24h en días laborables.<br />
              • Garantía: 90 días contra bugs críticos.<br />
              • Canal: WhatsApp empresarial o email.
            </p>
          </div>
        ) : (
          <Section_5 />
        )}
      </div>
    );
  }

  if (section === "1.1" || section === "1.2") {
    return <Section_1 mode={mode} />;
  }

  if (section === "2.1" || section === "2.2" || section === "2.3" || section === "2.4") {
    return <Section_2 mode={mode} />;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2 text-teal-700">{section}</h1>
      <div className="text-red-500 mb-4">Texto de orientación para esta sección (pendiente).</div>
      {mode === 'entrada' ? (
        <div className="bg-gray-100 p-4 rounded">Formulario de entrada para {section} (pendiente).</div>
      ) : (
        <div className="bg-white p-4 rounded border">Vista previa de {section} (pendiente).</div>
      )}
    </div>
  );
}

export default SectionRenderer;
