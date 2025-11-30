import React, { useState } from 'react';

type Section4Props = {
  mode: 'entrada' | 'visualizacion';
  values?: { [key: string]: string };
};

const Section_4: React.FC<Section4Props> = ({ mode, values }) => {

  const [formData, setFormData] = useState(values || {
    segmentosClientes: "Autónomos, pequeñas empresas, asociaciones y pymes que necesitan digitalizarse pero carecen de conocimientos técnicos o recursos. Especialmente en entornos donde el uso principal de tecnología es el móvil.",
    propuestaValor: "Convertimos problemas en soluciones digitales inteligentes, desde aplicaciones móviles hasta sistemas de automatización empresarial, con un enfoque ágil, escalable y centrado en el usuario. Escuchamos activamente los pain points de nuestros clientes para diseñar herramientas que ahorran tiempo, reducen errores, mejoran la comunicación interna y potencian la eficiencia.",
    canales: "Presencial (ferias locales, ayuntamientos, centros cívicos), online (redes sociales, email, web), y referidos. También alianzas con gestorías, centros de emprendimiento y asociaciones.",
    relacionClientes: "Relación cercana y humana: acompañamiento personalizado desde la primera entrevista hasta la entrega y soporte. El mismo equipo que vende suele dar el primer soporte técnico.",
    flujoIngresos: "Suscripción mensual (29–99 €/mes) por apps personalizadas y servicios de digitalización. También ventas puntuales de desarrollo a medida.",
    recursosClave: "Red de freelancers (desarrolladoras, diseñadoras UX/UI, especialistas en datos), herramientas tecnológicas (Firebase, Figma), y la experiencia de la fundadora en gestión de proyectos digitales.",
    actividadesClave: "Escucha activa y validación de necesidades, diseño y desarrollo de apps, prueba con colectivo, entrega con formación inicial, y soporte continuo.",
    sociosClave: "CodeOp (red de talento femenino/no binario), plataformas low-code (Bubble, Adalo), y proveedores de hosting y dominio (Google Cloud, Firebase).",
    estructuraCostes: "Costes fijos: asesoría, herramientas, hosting, telefonía. Costes variables: freelancers por proyecto. Sin sede física ni empleados fijos en fase inicial."
  });

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>, field: string) => {
    setFormData({ ...formData, [field]: e.target.value });
  };

  const renderBlock = (title: string, guide: string, field: keyof typeof formData) => (
    <div className="p-4 bg-gray-50 rounded-lg">
      <h3 className="font-bold mb-2">{title}</h3>
      <p className="text-rose-500 italic text-sm mb-2">{guide}</p>
      <textarea
        className="w-full min-h-[12rem] p-4 rounded-lg bg-gray-100"
        value={formData[field]}
        onChange={(e) => handleChange(e, field as string)}
      />
    </div>
  );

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
    <div className="p-6">
      {mode === 'entrada' ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {renderBlock("Segmentos de Clientes", "¿Para quién estamos creando valor? ¿Quiénes son nuestros clientes más importantes?", "segmentosClientes")}
          {renderBlock("Propuesta de Valor", "¿Qué problema estamos ayudando a resolver? ¿Qué necesidad estamos satisfaciendo?", "propuestaValor")}
          {renderBlock("Canales", "¿Con qué canales de comunicación estoy llegando a mis clientes?", "canales")}
          {renderBlock("Relación con los Clientes", "¿Qué tipo de relación tenemos con nuestros clientes?", "relacionClientes")}
          {renderBlock("Flujo de Ingresos", "¿De dónde me entra el dinero?", "flujoIngresos")}
          {renderBlock("Recursos Clave", "¿Qué recursos clave requiere nuestra propuesta de valor?", "recursosClave")}
          {renderBlock("Actividades Clave", "¿Qué actividades clave requiere mi propuesta de valor?", "actividadesClave")}
          {renderBlock("Socios Clave", "¿Quiénes son nuestros socios clave?", "sociosClave")}
          {renderBlock("Estructura de Costes", "¿Cuáles son los costes más importantes inherentes a nuestro modelo de negocio?", "estructuraCostes")}
        </div>
      ) : mode === 'visualizacion' ? (
        <div className="space-y-8">
          <div>
            <h3 className="text-xl font-semibold text-teal-700 mb-4">Segmentos de Clientes</h3>
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="text-gray-800 whitespace-pre-wrap">{formData.segmentosClientes}</p>
            </div>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-teal-700 mb-4">Propuesta de Valor</h3>
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="text-gray-800 whitespace-pre-wrap">{formData.propuestaValor}</p>
            </div>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-teal-700 mb-4">Canales</h3>
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="text-gray-800 whitespace-pre-wrap">{formData.canales}</p>
            </div>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-teal-700 mb-4">Relación con los Clientes</h3>
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="text-gray-800 whitespace-pre-wrap">{formData.relacionClientes}</p>
            </div>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-teal-700 mb-4">Flujo de Ingresos</h3>
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="text-gray-800 whitespace-pre-wrap">{formData.flujoIngresos}</p>
            </div>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-teal-700 mb-4">Recursos Clave</h3>
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="text-gray-800 whitespace-pre-wrap">{formData.recursosClave}</p>
            </div>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-teal-700 mb-4">Actividades Clave</h3>
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="text-gray-800 whitespace-pre-wrap">{formData.actividadesClave}</p>
            </div>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-teal-700 mb-4">Socios Clave</h3>
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="text-gray-800 whitespace-pre-wrap">{formData.sociosClave}</p>
            </div>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-teal-700 mb-4">Estructura de Costes</h3>
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="text-gray-800 whitespace-pre-wrap">{formData.estructuraCostes}</p>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default Section_4;