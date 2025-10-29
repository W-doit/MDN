import React from "react";

interface Section1Props {
  mode: 'entrada' | 'visualizacion';
  showTitles?: boolean;
}

const Section_1: React.FC<Section1Props> = ({ mode, showTitles = true }) => {
  const [descripcionProyecto, setDescripcionProyecto] = React.useState(
    "Wdoit es una empresa de digitalización humana que crea apps personalizadas y soluciones tecnológicas simples para autónomos, pequeñas organizaciones, asociaciones y microempresas que se sienten rezagadas frente a la tecnología. No vendemos software genérico ni automatizaciones frías: escuchamos las necesidades reales de cada cliente y construimos herramientas hechas a medida —desde el registro de jornada hasta la gestión de ensayos de un coro— que funcionan 100% desde el móvil, sin tecnicismos y con acompañamiento humano incluido. Además, Wdoit tiene un propósito social: da visibilidad y oportunidades reales a talento femenino y no binario en tech, demostrando que la digitalización puede ser útil, inclusiva y cercana. En resumen: Wdoit no digitaliza procesos. Digitaliza personas."
  );

  const [antecedentesProyecto, setAntecedentesProyecto] = React.useState(
    "Wdoit nace de una doble convicción: la tecnología debe ser accesible para quienes más la necesitan, y el talento femenino y no binario en tech merece oportunidades reales de impacto profesional. Su fundadora, con experiencia internacional como data scientist y technical solutions lead en organismos como la FAO, y como mentora de equipos de desarrollo en CodeOp (bootcamp exclusivo para mujeres y personas no binarias), ha liderado la creación y puesta en producción de soluciones digitales en entornos complejos (FAO, UAB, GfTads, Wfocus, etc.). Durante ese recorrido, observó dos brechas profundas: (1) la brecha digital: pequeñas organizaciones, autónomos, asociaciones y pymes —especialmente en entornos rurales o con recursos limitados— se quedan atrás porque las soluciones tecnológicas existentes son demasiado técnicas, caras o impersonales; (2) la brecha de género en tech: pese al talento demostrado, muchas desarrolladoras y especialistas en datos formadas en entornos inclusivos como CodeOp encuentran dificultades para acceder a proyectos reales con impacto, autonomía y visibilidad. Wdoit surge como respuesta a ambas realidades."
  );

  if (mode === 'visualizacion') {
    return (
      <div className="space-y-8">
        <div>
          {showTitles && <h3 className="text-xl font-semibold text-teal-700 mb-4">1.1. Descripción del Proyecto</h3>}
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="text-gray-800 whitespace-pre-wrap">{descripcionProyecto}</p>
          </div>
        </div>
        <div>
          {showTitles && <h3 className="text-xl font-semibold text-teal-700 mb-4">1.2. Antecedentes del Proyecto</h3>}
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="text-gray-800 whitespace-pre-wrap">{antecedentesProyecto}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* 1.1. Descripción del Proyecto */}
      <div className="space-y-4">
        {showTitles && <h3 className="text-xl font-semibold text-teal-700">1.1. Descripción del Proyecto</h3>}

        <div className="text-rose-600 italic text-sm leading-relaxed">
          Describir de forma breve y a ser posible gráfica en que consiste tu negocio describiéndolo en
          sentido general para luego ser desarrollado a lo largo del plan de negocio actual.
          Intenta que sea clara y concisa (imagina que se lo presentas a tus clientes y deben comprender
          el mismo).
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Descripción del Proyecto
          </label>
          <textarea
            className="w-full min-h-[200px] px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-vertical"
            value={descripcionProyecto}
            onChange={(e) => setDescripcionProyecto(e.target.value)}
            placeholder="Describe tu proyecto aquí..."
          />
        </div>
      </div>

      {/* 1.2. Antecedentes del Proyecto */}
      <div className="space-y-4">
        {showTitles && <h3 className="text-xl font-semibold text-teal-700">1.2. Antecedentes del Proyecto</h3>}

        <div className="text-rose-600 italic text-sm leading-relaxed">
          Definir el perfil del emprendedor/es; cómo ha surgido la idea.
          Describe a los integrantes del equipo, indicando qué es lo que aporta cada uno/a; así como
          tanto el por qué como cuál ha sido su motivación para comenzar este proyecto.
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Antecedentes del Proyecto
          </label>
          <textarea
            className="w-full min-h-[250px] px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-vertical"
            value={antecedentesProyecto}
            onChange={(e) => setAntecedentesProyecto(e.target.value)}
            placeholder="Describe los antecedentes de tu proyecto aquí..."
          />
        </div>
      </div>
    </div>
  );
};

export default Section_1;