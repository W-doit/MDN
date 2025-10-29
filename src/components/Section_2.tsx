import React from "react";

interface Section2Props {
  mode: 'entrada' | 'visualizacion';
  showTitles?: boolean;
}

const Section_2: React.FC<Section2Props> = ({ mode, showTitles = true }) => {
  const [proposito, setProposito] = React.useState(
    "Acercar la digitalización a quienes más la necesitan y hacerlo con talento que históricamente ha sido excluido del sector tech.\nNuestra razón de ser es doble:\nEmpoderar a pequeñas organizaciones, autónomos y colectivos que se sienten perdidos frente a la tecnología, ofreciéndoles soluciones simples, útiles y acompañadas por personas reales.\nCrear oportunidades reales para desarrolladoras, data scientists y especialistas femeninas y no binarias, dándoles espacio para liderar proyectos con impacto desde el primer día."
  );

  const [mision, setMision] = React.useState(
    "Nuestra misión es acercar la digitalización a quienes más lo necesitan, (autonomos, pymes, poco digitalizado) desarrollando aplicaciones, procesos de automatización y soluciones tecnológicas simples, personalizadas y fáciles de usar, incluso para quienes solo utilizan un teléfono móvil. Bajo la dirección directa de nuestro CEO y con el apoyo de una red flexible de freelancers especializados e inclusivo, escuchamos cada necesidad, analizamos los problemas y creamos herramientas a medida que optimicen procesos, reduzcan costos y mejoren la competitividad de pequeños negocios, emprendedores y organizaciones que buscan dar su primer gran paso hacia el mundo digital.\n\nQUÉ (producto/servicio): Creamos apps, procesos de automatización y herramientas de digitalización personalizadas, fáciles de entender y usar, incluso para quienes no tienen experiencia tecnológica.\n\nA QUIÉN (cliente): Autonomos, personas, pequeños negocios, asociaciones y pymes que necesitan modernizar su gestión pero carecen de conocimientos técnicos o recursos para grandes inversiones.\n\nDÓNDE (selección de mercado): Principalmente en mercados locales y regionales, con proyección a comunidades que buscan primeros pasos en digitalización, incluyendo entornos donde el uso principal de tecnología es el móvil.\n\nCÓMO (estrategia de negocio):\nLiderazgo de un CEO que gestiona cada proyecto de manera directa y personalizada.\nRed de freelancers especializados en desarrollo de software, diseño y automatización que aporta flexibilidad, talento y escalabilidad según las necesidades de cada cliente.\nMetodología cercana, basada en entrevistas, acompañamiento y formación simple, para asegurar que los clientes comprendan y utilicen las herramientas sin barreras.\n\nPARA QUÉ (objetivos a cumplir):\nReducir la brecha digital, permitiendo que más personas y negocios se beneficien de la tecnología.\nOptimizar procesos de trabajo y comunicación.\nAumentar la competitividad de quienes antes no podían acceder a soluciones digitales."
  );

  const [vision, setVision] = React.useState(
    "En los próximos años, Wdoit quiere consolidarse como una referencia en digitalización accesible y acompañada, tanto en España como en otros mercados hispanohablantes. Aspiramos a ser la primera opción para pequeñas organizaciones, autónomos y colectivos que necesitan dar sus primeros pasos digitales sin perder su esencia ni su tiempo. Al mismo tiempo, queremos seguir creciendo como una plataforma que visibiliza y da oportunidades reales a talento femenino y no binario en tecnología, demostrando que soluciones simples, bien hechas y con acompañamiento humano pueden tener un impacto profundo y duradero."
  );

  const [valores, setValores] = React.useState(
    "Inclusión activa: creemos que la diversidad no es un plus, es la base de mejores soluciones.\nTecnología sin tecnicismos: si no se entiende en 5 minutos, no es para nuestros clientes.\nAcompañamiento antes que automatización: no vendemos software, vendemos tranquilidad y progreso.\nCompromiso con lo local y lo global: diseñamos apps para una asociación de Almería y para una ONG en Latinoamérica con el mismo cuidado.\nTransparencia radical: en precios, en procesos, en expectativas. Sin sorpresas.\nEmpoderamiento real: damos a nuestras desarrolladoras y clientas el protagonismo que merecen."
  );

  if (mode === 'visualizacion') {
    return (
      <div className="space-y-8">
        <div>
          {showTitles && <h3 className="text-xl font-semibold text-teal-700 mb-4">2.1. Propósito</h3>}
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="text-gray-800 whitespace-pre-wrap">{proposito}</p>
          </div>
        </div>

        <div>
          {showTitles && <h3 className="text-xl font-semibold text-teal-700 mb-4">2.2. Misión</h3>}
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="text-gray-800 whitespace-pre-wrap">{mision}</p>
          </div>
        </div>

        <div>
          {showTitles && <h3 className="text-xl font-semibold text-teal-700 mb-4">2.3. Visión</h3>}
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="text-gray-800 whitespace-pre-wrap">{vision}</p>
          </div>
        </div>

        <div>
          {showTitles && <h3 className="text-xl font-semibold text-teal-700 mb-4">2.4. Valores</h3>}
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="text-gray-800 whitespace-pre-wrap">{valores}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* 2.1. Propósito */}
      <div className="space-y-4">
        {showTitles && <h3 className="text-xl font-semibold text-teal-700">2.1. Propósito</h3>}

        <div className="text-rose-600 italic text-sm leading-relaxed">
          Es tu razón de ser y va más allá de los beneficios esperados. Es tu motivación real de porqué
          inicias el proyecto o porqué vas a hacer lo descrito en el punto 1.1. de este documento.
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Propósito
          </label>
          <textarea
            className="w-full min-h-[180px] px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-vertical"
            value={proposito}
            onChange={(e) => setProposito(e.target.value)}
            placeholder="Describe el propósito de tu proyecto..."
          />
        </div>
      </div>

      {/* 2.2. Misión */}
      <div className="space-y-4">
        {showTitles && <h3 className="text-xl font-semibold text-teal-700">2.2. Misión</h3>}

        <div className="text-rose-600 italic text-sm leading-relaxed mb-4">
          <div className="mb-2">a) QUÉ (producto/servicio)</div>
          <div className="mb-2">b) A QUIÉN (cliente)</div>
          <div className="mb-2">c) DÓNDE (selección de mercado)</div>
          <div className="mb-2">d) CÓMO (estrategia de negocio)</div>
          <div className="mb-2">e) PARA QUÉ (objetivos a cumplir)</div>
          <div>Cuenta que la Misión es lo que "haces" para alcanzar tu propósito.</div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Misión
          </label>
          <textarea
            className="w-full min-h-[300px] px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-vertical"
            value={mision}
            onChange={(e) => setMision(e.target.value)}
            placeholder="Describe la misión de tu proyecto siguiendo la estructura QUÉ/A QUIÉN/DÓNDE/CÓMO/PARA QUÉ..."
          />
        </div>
      </div>

      {/* 2.3. Visión */}
      <div className="space-y-4">
        {showTitles && <h3 className="text-xl font-semibold text-teal-700">2.3. Visión</h3>}

        <div className="text-rose-600 italic text-sm leading-relaxed">
          Añade aquí el texto de lo que te gustaría ver o ser.
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Visión
          </label>
          <textarea
            className="w-full min-h-[180px] px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-vertical"
            value={vision}
            onChange={(e) => setVision(e.target.value)}
            placeholder="Describe la visión de tu proyecto..."
          />
        </div>
      </div>

      {/* 2.4. Valores */}
      <div className="space-y-4">
        {showTitles && <h3 className="text-xl font-semibold text-teal-700">2.4. Valores</h3>}

        <div className="text-rose-600 italic text-sm leading-relaxed">
          Ejemplo: Los valores que la empresa se ha fijado para transmitir a sus clientes son los que se
          enumeran a continuación y forman parte de la propia idea de empresa:
          ✔ Credibilidad: ✔ Confianza: ✔ Cercanía: ✔ Utilidad: ✔ Seriedad: ✔ Interactividad: ✔ Rapidez:
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Valores
          </label>
          <textarea
            className="w-full min-h-[200px] px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-vertical"
            value={valores}
            onChange={(e) => setValores(e.target.value)}
            placeholder="Describe los valores de tu proyecto..."
          />
        </div>
      </div>
    </div>
  );
};

export default Section_2;