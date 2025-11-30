import React, { useState } from 'react';

interface Subsection {
  id: string;
  title: string;
  guide: string;
  defaultValue: string;
}

const subsections: Subsection[] = [
  {
    id: '3.7.1',
    title: '3.7.1. Realización del análisis de la competencia',
    guide: 'Describe cómo has realizado el análisis de la competencia: fuentes consultadas, herramientas usadas, criterios de comparación, etc.',
    defaultValue: 'Se ha realizado una búsqueda activa en Google con términos como \"app para asociaciones\", \"registro de jornada móvil\", \"digitalización para autónomos\", y se ha revisado el mercado de apps en Play Store/App Store, marketplaces de freelancers (Malt, Workana), y agencias digitales locales. También se han analizado soluciones genéricas como Notion, Trello o Typeform. El enfoque ha sido identificar si ofrecen: acompañamiento humano, simplicidad para no tecnólogos, y precios accesibles para microempresas.'
  },
  {
    id: '3.7.2',
    title: '3.7.2. Preguntas a responder tras realizar un análisis de la competencia',
    guide: 'Responde a las preguntas clave sobre la competencia: quiénes son, dónde están, a quién atienden, qué ofrecen, fortalezas y debilidades, etc.',
    defaultValue: '• Competidores directos: muy pocos. Algunas apps como \"Asociapp\" o \"TimeTrack\" abordan nichos parciales, pero sin acompañamiento humano ni enfoque en no tecnólogos.\n• Competidores indirectos:\n– SaaS genéricas (Notion, Airtable): potentes, pero con curva de aprendizaje alta y sin soporte personalizado.\n– Agencias digitales: ofrecen desarrollo a medida, pero con precios elevados (2.000–10.000 €) y sin enfoque en usabilidad móvil.\n– Freelancers en plataformas: calidad variable, sin garantía de experiencia de usuario ni soporte postventa.\n• Fortalezas de la competencia: escalabilidad técnica, presencia en grandes ciudades, integraciones complejas.\n• Debilidades: ausencia de acompañamiento humano, enfoque técnico, precios inaccesibles para microempresas, y poca empatía con no tecnólogos.\n• Nuestra ventaja diferencial: combinamos apps personalizadas + acompañamiento humano real + enfoque 100% móvil + precios accesibles + propósito inclusivo (talento femenino/no binario).'
  },
  {
    id: '3.7.3',
    title: '3.7.3. Análisis de las 5 Fuerzas de Porter',
    guide: 'Aplica el modelo de las 5 Fuerzas de Porter a tu sector: rivalidad, amenaza de nuevos competidores, poder de clientes, poder de proveedores, y amenaza de sustitutos.',
    defaultValue: '1. Rivalidad entre competidores existentes: Baja a media. El mercado está fragmentado y pocos actores ofrecen una solución integral para no tecnólogos.\nAmenaza de nuevos competidores: Media. La barrera técnica es baja (herramientas low-code), pero replicar el acompañamiento humano + propósito inclusivo requiere compromiso real, no solo tecnología.\nPoder de negociación de los clientes: Alto. Los clientes son sensibles al precio y tienen alternativas gratuitas (WhatsApp, Excel). Por eso, Wdoit apuesta por valor emocional y funcional claro: tranquilidad, tiempo, profesionalismo.\nPoder de negociación de los proveedores: Bajo. Las herramientas tecnológicas (Firebase, Google Cloud) son estandarizadas y competitivas. El “talento” es una red flexible, no un proveedor único.\nAmenaza de productos sustitutivos: Alta. WhatsApp, Excel, papel y llamadas siguen siendo la norma. La clave está en hacer la transición tan simple y valiosa que supere la inercia del cliente.'
  }
];

const Section_3_7_Inputs: React.FC = () => {
  const [values, setValues] = useState<Record<string, string>>(
    subsections.reduce((acc, subsection) => {
      acc[subsection.id] = subsection.defaultValue;
      return acc;
    }, {} as Record<string, string>)
  );

  const handleChange = (id: string, value: string) => {
    setValues(prev => ({ ...prev, [id]: value }));
  };

  return (
    <div className="space-y-8">
      {subsections.map(subsection => (
        <div key={subsection.id} className="border border-teal-300 rounded-lg p-4 bg-white shadow-sm">
          <h4 className="text-lg font-bold text-teal-700 mb-2">{subsection.title}</h4>
          <p className="text-rose-500 text-sm mb-4 italic">{subsection.guide}</p>
          <textarea
            className="w-full bg-gray-50 p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500"
            rows={6}
            value={values[subsection.id]}
            onChange={(e) => handleChange(subsection.id, e.target.value)}
          />
        </div>
      ))}
    </div>
  );
};

export default Section_3_7_Inputs;