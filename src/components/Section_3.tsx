import React from "react";

interface Section3Props {
  mode: 'entrada' | 'visualizacion';
  showTitles?: boolean;
}

const Section_3: React.FC<Section3Props> = ({ mode, showTitles = true }) => {
  const [productoServicio, setProductoServicio] = React.useState("En Wdoit creamos apps personalizadas y soluciones digitales a medida para pequeñas organizaciones, autónomos, asociaciones y pymes que necesitan digitalizarse sin complicaciones.\nNo vendemos software genérico ni plantillas impersonales. Escuchamos tus procesos reales —ya sea gestionar ensayos de un coro, registrar la jornada laboral desde el móvil o coordinar pagos en una asociación— y construimos una herramienta simple, funcional y hecha para ti, que funcione desde el primer día incluso si solo usas un teléfono.\n\nCada solución incluye:\n✅ Diseño centrado en tu rutina diaria (nada de tecnicismos).\n✅ Acompañamiento humano: te explicamos, instalamos y seguimos cerca hasta que te sientas seguro.\n✅ Todo incluido: desarrollo, formación básica, soporte inicial y actualizaciones menores.\n\nNuestro objetivo no es que tengas una app… es que ganes tiempo, reduzcas estrés y puedas centrarte en lo que realmente haces bien.");

  const [mercadoInicial, setMercadoInicial] = React.useState("A) Definición del mercado objetivo\nWdoit se dirige inicialmente al mercado español, con especial atención a autónomos, pequeñas empresas (menos de 10 empleados), asociaciones culturales, colectivos locales y entidades sin ánimo de lucro que aún no han dado el salto digital o lo han hecho de forma precaria (usando WhatsApp, Excel o papel).\nA largo plazo, el modelo es escalable a otros mercados hispanohablantes, especialmente en Latinoamérica, donde existe una brecha digital similar y un alto uso del móvil como única herramienta tecnológica.\nEste segmento representa una parte significativa del tejido productivo: en España hay más de 3,5 millones de autónomos y más de 1,3 millones de pymes, de las cuales el 95% son microempresas (INE, 2023). Además, existen más de 300.000 asociaciones inscritas en registros estatales y autonómicos, muchas de ellas gestionadas por voluntarios sin formación tecnológica.");
  const [situacionMercado, setSituacionMercado] = React.useState("B) Situación actual del mercado y soluciones alternativas\nHoy, estos colectivos enfrentan la digitalización con herramientas inadecuadas o insuficientes:\nWhatsApp, grupos de Telegram y llamadas para coordinar actividades.\nExcel o papel para gestionar pagos, asistencias o jornadas laborales.\nApps genéricas (Google Forms, Trello, Asana) que no se adaptan a sus procesos reales y generan frustración.\nFreelancers locales o informáticos que ofrecen soluciones técnicas, pero sin acompañamiento, formación ni enfoque en usabilidad. (gestoria para admin, fiscal,)Investigar…\nMuchos no digitalizan porque no encuentran soluciones simples, asequibles y con soporte humano cercano. El resultado: pérdida de tiempo, errores administrativos, incumplimiento normativo (como en el registro de jornada) y dificultad para crecer.");
  const [competencia, setCompetencia] = React.useState("C) Competencia directa e indirecta\nCompetencia indirecta (mayoritaria):\nHerramientas SaaS genéricas: Typeform, Airtable, Notion, Zoho — potentes, pero con curva de aprendizaje alta y sin personalización ni acompañamiento, muy caras.\nAgencias digitales tradicionales: ofrecen desarrollo a medida, pero con precios elevados (miles de euros), plazos largos y lenguaje técnico.\nFreelancers en plataformas (Malt, Workana, Fiverr): calidad variable, sin enfoque en experiencia de usuario ni soporte postventa.\nCompetencia directa (limitada):\nActualmente, hay muy pocos actores que combinen desarrollo a medida + acompañamiento humano + enfoque en no tecnólogos + precios accesibles. Algunas iniciativas emergentes en nichos específicos (como apps para comunidades de vecinos o clubs deportivos) existen, pero ninguna con un modelo inclusivo de talento femenino/no binario ni con vocación de puente digital universal.   (es posible que existan autonomos desarrollando algo parecido pero no son visibles freelancers añadir)\n\n\nTendencias del mercado que favorecen a Wdoit\nObligación legal de registro de jornada (Real Decreto-ley 8/2019): millones de autónomos y microempresas deben cumplir, pero carecen de soluciones simples y móviles.\nCrecimiento de asociaciones y colectivos culturales: especialmente en entornos rurales y de economía social, que buscan profesionalizarse sin perder su esencia.\nSubvenciones públicas para digitalización: el Kit Digital (Next Generation EU) ha inyectado cientos de millones en ayudas para pymes y autónomos, pero muchas no saben cómo aprovecharlas por falta de orientación.\nAumento del uso exclusivo del móvil: según el Informe Mobile Economy de GSMA (2023), el 87% de los españoles usa smartphone como principal dispositivo, y en zonas rurales o entre mayores de 50 años, es a menudo el único. (y ahora 2024???)\nBrecha digital persistente: según el Índice de Economía y Sociedad Digital (DESI 2023), España está por encima de la media UE en conectividad, pero el 42% de las pymes aún no usa herramientas básicas de digitalización.");

  const [estudiosCuantitativos, setEstudiosCuantitativos] = React.useState("a). Tamaño del tejido productivo no digitalizado\nEn España hay 3,52 millones de autónomos (Fuente: Unión de Profesionales y Autónomos – UPTA, 2024 ).\nExisten 1,34 millones de empresas, de las cuales el 95,4% son microempresas (menos de 10 empleados) (Fuente: INE – Estadística de Empresas, 2023 ).\nSegún el Índice DESI 2023 (Digital Economy and Society Index, Comisión Europea), el 42% de las pymes españolas aún no usan herramientas básicas de digitalización (como CRM, facturación electrónica o gestión de inventario).\n**** competidor indirecto las franquicias que compran empresas pequeñas y tienen sus propios sistemas. la perdida del pequeño comercio\nb). Brecha digital en colectivos locales\nHay más de 300.000 asociaciones inscritas en registros estatales y autonómicos (Fuente: Ministerio del Interior – Registro Nacional de Asociaciones, 2024 ).\nUn estudio de la Fundación Telefónica (2023) indica que el 68% de las asociaciones culturales y sociales usan solo WhatsApp y Excel para su gestión interna, y el 74% no ha recibido formación digital en los últimos 3 años.\nc). Uso del móvil como principal (o único) dispositivo\nEl 87% de la población española usa smartphone, y en personas mayores de 50 años, el 61% lo usa como único dispositivo digital (Fuente: Informe Mobile Economy – GSMA, 2023 ).\nEn zonas rurales, el 52% de los autónomos no dispone de ordenador fijo, según el Observatorio de Digitalización del CER (2022).\n\n\n\nd). Marco regulatorio que impulsa la digitalización\nDesde 2019, el Real Decreto-ley 8/2019 obliga a registrar la jornada laboral de forma objetiva, fiable y no manipulable.\nSe estima que más de 1,2 millones de autónomos con empleados están obligados a cumplir esta norma, pero solo el 30% ha implementado un sistema digital (Fuente: [Ministerio de Trabajo, 2023]).\ne). Ayudas públicas disponibles\nEl Kit Digital (Next Generation EU) ha destinado más de 3.000 millones de euros a subvencionar la digitalización de pymes y autónomos en España. La convocatoria actual acaba 31 Octubre.\nMetodología de recopilación\nRevisión de bases de datos públicas (INE, Ministerios, Red.es, Comisión Europea).\nAnálisis de informes sectoriales (Fundación Telefónica, GSMA, Observatorios de digitalización).\nValidación cruzada de cifras entre fuentes para asegurar coherencia.\nUso de datos de 2022–2024 para garantizar actualidad.");

  const [cuantificacionMercado, setCuantificacionMercado] = React.useState("1. TAM (Total Addressable Market)\nMercado total potencial en España que podría necesitar soluciones como las de Wdoit:\nAutónomos con empleados: ~1,2 millones (obligados por ley a registrar jornada)\nMicroempresas (<10 empleados): ~1,28 millones\nAsociaciones culturales, sociales y colectivos locales: ~300.000\nTotal TAM: ~2,78 millones de entidades en España que podrían beneficiarse de digitalización accesible y acompañada.\nFuente: INE 2023, Ministerio de Trabajo 2023, Registro Nacional de Asociaciones 2024.\n\n2. SAM (Serviceable Addressable Market)\nSegmento alcanzable con el modelo actual de Wdoit (soluciones personalizadas + acompañamiento humano, enfoque en no tecnólogos, precios accesibles, idioma español):\nAutónomos con empleados que aún no han digitalizado el registro de jornada: ~840.000 (70% del total, según Ministerio de Trabajo).\nMicroempresas no digitalizadas (según DESI 2023, el 42% no usa herramientas básicas): ~540.000.\nAsociaciones que usan solo WhatsApp/Excel y buscan profesionalizarse: ~150.000 (50% del total, según Fundación Telefónica 2023).\nTotal SAM: ~1,53 millones de entidades en España.\n\n3. SOM (Serviceable Obtainable Market)\nClientes realistas a capturar en los primeros 3 años, considerando:\nModelo de suscripción mensual (ej: 29–99 €/mes por app + soporte).\nCapacidad de acompañamiento humano: cada técnico/mentor puede dar soporte activo a ~20–30 clientes simultáneos sin perder calidad.\nCrecimiento escalable: al aumentar clientes, se incorporan más talentos femeninos/no binarios a la red.\nSupuestos conservadores:\nAño 1: 60 clientes\nAño 2: 200 clientes\nAño 3: 500 clientes\nSOM (año 3): 500 entidades → 0,03% del SAM, una cifra muy realista y sostenible para una startup con enfoque de calidad sobre cantidad.\nIngresos anuales estimados (año 3):\nPromedio de suscripción: 60 €/mes/cliente\nIngresos recurrentes anuales: 500 × 60 € × 12 = 360.000 €/año\nEste modelo es altamente escalable. Si el 10% del SAM adoptara Wdoit a largo plazo, el potencial sería de +150.000 clientes y +100M€ ARR —pero el enfoque inicial es selectivo, cercano y centrado en impacto real.");

  const [tam, setTam] = React.useState<number>(2780000);
  const [sam, setSam] = React.useState<number>(1530000);
  const [som, setSom] = React.useState<number>(500);

  const [analisisPestel, setAnalisisPestel] = React.useState("1. Factores Políticos\nApoyo institucional a la digitalización: el Gobierno de España impulsa activamente la transformación digital de pymes y autónomos mediante el Kit Digital (Next Generation EU), con más de 3.000 millones de euros en ayudas. Esto facilita la adopción de soluciones como las de Wdoit.\nPolíticas de igualdad y empleo femenino: existen líneas de subvención y apoyo a empresas con enfoque de género (ej: programas de Red.es, Ministerio de Igualdad), que pueden beneficiar a Wdoit por su modelo inclusivo.\nEstabilidad regulatoria: en general, el marco político español es favorable a la innovación digital, aunque puede haber cambios en prioridades según gobiernos autonómicos.\nDebilidad: exceso de regulación que debilita la innovación (¿pero me afecta?)\n\n2. Factores Económicos\nAlta tasa de autónomos y microempresas: España tiene más de 3,5 millones de autónomos y 1,3 millones de pymes, muchas con bajos márgenes y poca inversión en tecnología.\nInflación y restricción del gasto: en contextos de incertidumbre económica, los clientes buscan soluciones asequibles, de bajo riesgo y con ROI inmediato —justo el enfoque de Wdoit (suscripción mensual baja, sin grandes inversiones iniciales).\nAcceso a financiación pública: las ayudas del Kit Digital permiten que clientes con pocos recursos puedan pagar servicios digitales sin coste directo.\n\n3. Factores Socioculturales\nBrecha digital generacional y geográfica: muchas pymes, asociaciones y autónomos mayores o en zonas rurales no se sienten cómodos con la tecnología, lo que genera rechazo o parálisis.\nConfianza como valor clave: en entornos de proximidad (asociaciones, colectivos locales), la relación personal y el acompañamiento humano pesan más que la tecnología en sí.\nCreciente conciencia sobre diversidad en tech: hay una demanda social (y corporativa) creciente por apoyar iniciativas lideradas por mujeres y personas no binarias, lo que refuerza la identidad de marca de Wdoit.\n\n4. Factores Tecnológicos\nAlta penetración del móvil: el 87% de los españoles usa smartphone, y en muchos casos es el único dispositivo. Esto exige soluciones 100% móviles, simples y sin dependencia de ordenador.\nMadurez de herramientas low-code/no-code: permiten desarrollar apps personalizadas más rápido y a menor coste, facilitando la escalabilidad de Wdoit sin sacrificar calidad.\nIntegración con herramientas comunes: WhatsApp, Google Workspace, pasarelas de pago, etc., son ya parte del día a día de los clientes. Las soluciones deben conectarse con lo que ya usan, no reemplazarlo.\n\n5. Factores Ecológicos\nBajo impacto ambiental directo: Wdoit opera en entornos digitales, sin producción física ni residuos industriales. (pero los uso, base de datos, dispositivos electronicos, contaminamos indirectamente).\nContribución indirecta a la sostenibilidad: al digitalizar procesos (reduciendo papel, desplazamientos, errores administrativos), Wdoit ayuda a sus clientes a ser más sostenibles.\nConciencia ambiental creciente: aunque no es un driver principal para el cliente objetivo, sí refuerza la imagen de una empresa moderna y responsable.\n\n6. Factores Legales\nObligación de registro de jornada: el Real Decreto-ley 8/2019 obliga a autónomos con empleados a registrar la jornada de forma fiable, lo que genera una necesidad urgente y legal de soluciones digitales simples.\nCumplimiento RGPD: cualquier app que gestione datos personales (miembros, empleados, pagos) debe cumplir con la normativa europea. Wdoit debe garantizar este cumplimiento por defecto.\nPropiedad intelectual: las apps desarrolladas son propiedad del cliente (a menos que se acuerde lo contrario), lo que refuerza la confianza y evita conflictos. (¿quien ha tenido la idea? o propiedad industrial ¿quien la hace? patentes?)\ncontratos especificos");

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

        <div>
          <h3 className="text-xl font-semibold text-teal-700 mb-4">3.2. Mercados, clientes, competencia</h3>
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="text-gray-800 whitespace-pre-wrap">{mercadoInicial || "Pendiente de completar"}</p>
          </div>
        </div>

        <div>
          <h4 className="text-lg font-semibold text-teal-600 mb-4">3.2.1. Situación del Mercado</h4>

          <div className="ml-4 space-y-6">
            <div>
              <h5 className="font-medium text-teal-500 mb-2">A) Mercado objetivo inicial y a medio/largo plazo</h5>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-800 whitespace-pre-wrap">{mercadoInicial || "Pendiente de completar"}</p>
              </div>
            </div>

            <div>
              <h5 className="font-medium text-teal-500 mb-2">B) Situación actual del mercado y soluciones alternativas</h5>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-800 whitespace-pre-wrap">{situacionMercado || "Pendiente de completar"}</p>
              </div>
            </div>

            <div>
              <h5 className="font-medium text-teal-500 mb-2">C) Competencia directa e indirecta</h5>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-800 whitespace-pre-wrap">{competencia || "Pendiente de completar"}</p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-lg font-semibold text-teal-600 mb-4">3.2.1.1. Estudios cuantitativos</h4>
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="text-gray-800 whitespace-pre-wrap">{estudiosCuantitativos || "Pendiente de completar"}</p>
          </div>
        </div>

        <div>
          <h4 className="text-lg font-semibold text-teal-600 mb-4">3.2.1.2. Cuantificación del mercado objetivo</h4>
          <div className="bg-gray-50 p-6 rounded-lg mb-4">
            <p className="text-gray-800 whitespace-pre-wrap">{cuantificacionMercado || "Pendiente de completar"}</p>
          </div>

          {/* TAM-SAM-SOM Visualization */}
          {(tam > 0 || sam > 0 || som > 0) && (
            <div className="bg-white p-6 rounded-lg border border-gray-200 mb-4">
              <h5 className="text-md font-semibold text-teal-700 mb-4">Representación TAM-SAM-SOM</h5>

              <div className="flex justify-center items-end mb-4" style={{ height: '300px' }}>
                <div className="relative" style={{ width: '450px', height: '225px' }}>
                  {/* TAM - Círculo más grande (base) */}
                  <div
                    className="absolute bottom-0 left-1/2 transform -translate-x-1/2 bg-blue-500 rounded-t-full border-6 border-white"
                    style={{
                      width: `${Math.max(90, (tam / Math.max(tam, sam, som)) * 450)}px`,
                      height: `${Math.max(45, (tam / Math.max(tam, sam, som)) * 225)}px`,
                      clipPath: 'ellipse(50% 100% at 50% 100%)'
                    }}
                  ></div>

                  {/* SAM - Círculo mediano */}
                  <div
                    className="absolute bottom-0 left-1/2 transform -translate-x-1/2 bg-green-500 rounded-t-full border-6 border-white"
                    style={{
                      width: `${Math.max(60, (sam / Math.max(tam, sam, som)) * 360)}px`,
                      height: `${Math.max(30, (sam / Math.max(tam, sam, som)) * 180)}px`,
                      clipPath: 'ellipse(50% 100% at 50% 100%)'
                    }}
                  ></div>

                  {/* SOM - Círculo más pequeño */}
                  <div
                    className="absolute bottom-0 left-1/2 transform -translate-x-1/2 bg-teal-500 rounded-t-full border-6 border-white"
                    style={{
                      width: `${Math.max(30, (som / Math.max(tam, sam, som)) * 270)}px`,
                      height: `${Math.max(15, (som / Math.max(tam, sam, som)) * 135)}px`,
                      clipPath: 'ellipse(50% 100% at 50% 100%)'
                    }}
                  ></div>

                  {/* Etiquetas de valores */}
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white font-bold text-sm">
                    {tam > 0 ? (tam / 1000000).toFixed(2) + 'M€' : '0'}
                  </div>
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white font-bold text-sm" style={{ marginTop: '-30px' }}>
                    {sam > 0 ? (sam / 1000000).toFixed(2) + 'M€' : '0'}
                  </div>
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white font-bold text-sm" style={{ marginTop: '-60px' }}>
                    {som > 0 ? som.toLocaleString() + ' unds' : '0'}
                  </div>
                </div>
              </div>

              <div className="text-xs text-gray-600 text-center grid grid-cols-3 gap-4">
                <div>
                  <span className="inline-block w-4 h-4 bg-blue-500 rounded-full mr-2"></span>
                  TAM: {tam > 0 ? (tam / 1000000).toFixed(2) + 'M€' : '0'} - Mercado Total Dirigible
                </div>
                <div>
                  <span className="inline-block w-4 h-4 bg-green-500 rounded-full mr-2"></span>
                  SAM: {sam > 0 ? (sam / 1000000).toFixed(2) + 'M€' : '0'} - Mercado Dirigible Servible
                </div>
                <div>
                  <span className="inline-block w-4 h-4 bg-teal-500 rounded-full mr-2"></span>
                  SOM: {som > 0 ? som.toLocaleString() + ' unds' : '0'} - Mercado Obtenible Servible
                </div>
              </div>
            </div>
          )}
        </div>

        <div>
          <h4 className="text-lg font-semibold text-teal-600 mb-4">3.2.1.3. Análisis PESTEL</h4>
          {analisisPestel ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {analisisPestel.split(/\d+\.\s*Factores\s+/).filter(item => item.trim()).map((factor, index) => {
                const factorTitles = [
                  "Políticos",
                  "Económicos", 
                  "Socioculturales",
                  "Tecnológicos",
                  "Ecológicos",
                  "Legales"
                ];
                
                const factorColors = [
                  "bg-red-50 border-red-200 text-red-800",
                  "bg-blue-50 border-blue-200 text-blue-800",
                  "bg-green-50 border-green-200 text-green-800", 
                  "bg-purple-50 border-purple-200 text-purple-800",
                  "bg-yellow-50 border-yellow-200 text-yellow-800",
                  "bg-indigo-50 border-indigo-200 text-indigo-800"
                ];
                
                return (
                  <div key={index} className={`p-6 rounded-lg border-2 ${factorColors[index] || 'bg-gray-50 border-gray-200 text-gray-800'}`}>
                    <h5 className="text-lg font-semibold mb-3">
                      {index + 1}. Factores {factorTitles[index] || `Factor ${index + 1}`}
                    </h5>
                    <div className="text-sm leading-relaxed whitespace-pre-wrap">
                      {factor.trim()}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="text-gray-800">Pendiente de completar</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {showTitles && <h2 className="text-2xl font-bold text-teal-700 mb-6">3. DEFINIR EL MODELO DE NEGOCIO</h2>}

      {/* 3.1. Producto / Servicio */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-teal-700">3.1. Producto / Servicio</h3>

        <div className="text-rose-600 italic text-sm leading-relaxed">
          Que vamos a hacer, definiendo que problema ayudamos a resolver.
          Intenta que sea en un lenguaje comercial. Imagina que es el texto que vas a poner en tu web o
          dossier comercial y por lo tanto debe ser directo, no excesivamente largo, en lenguaje
          comercial y fácil de entender para cada uno de tus segmentos de clientes.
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

      {/* 3.2. Mercados, clientes, competencia */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-teal-700">3.2. Mercados, clientes, competencia</h3>

        <div className="text-rose-600 italic text-sm leading-relaxed">
          Es importante conocer desde el principio el tamaño del mercado al que debe dirigirse nuestra
          empresa. Eso nos permitirá acotar la tipología de nuestros clientes, la dimensión de nuestro
          mercado y por lo tanto las posibilidades de este.
          El tamaño del mercado es fundamental para comprender el potencial de nuestro proyecto y
          resulta especialmente importante cuando vamos a necesitar del apoyo de inversores.
          En este punto debes trabajar en ello.
        </div>

        {/* 3.2.1. Situación del Mercado */}
        <div className="space-y-6">
          <h4 className="text-lg font-semibold text-teal-600">3.2.1. Situación del Mercado</h4>

          <div className="ml-4 space-y-6">
            <div>
              <h5 className="font-medium text-teal-500 mb-2">A) Definir el mercado al que queremos dirigirnos en el momento inicial y a medio/largo plazo</h5>
              <textarea
                className="w-full min-h-[120px] px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-vertical"
                value={mercadoInicial}
                onChange={(e) => setMercadoInicial(e.target.value)}
                placeholder="Define tu mercado objetivo inicial y proyecciones a medio/largo plazo..."
              />
            </div>

            <div>
              <h5 className="font-medium text-teal-500 mb-2">B) Definir como se encuentra el mercado en este momento y que soluciones alternativas a las nuestras existen</h5>
              <textarea
                className="w-full min-h-[120px] px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-vertical"
                value={situacionMercado}
                onChange={(e) => setSituacionMercado(e.target.value)}
                placeholder="Describe la situación actual del mercado y las soluciones alternativas..."
              />
            </div>

            <div>
              <h5 className="font-medium text-teal-500 mb-2">C) Que empresas o como se está solucionando el problema en este momento (competencia directa e indirecta), a alto nivel</h5>
              <textarea
                className="w-full min-h-[120px] px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-vertical"
                value={competencia}
                onChange={(e) => setCompetencia(e.target.value)}
                placeholder="Describe la competencia directa e indirecta a alto nivel..."
              />
            </div>
          </div>
        </div>

        {/* 3.2.1.1. Estudios cuantitativos */}
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-teal-600">3.2.1.1. Estudios cuantitativos</h4>

          <div className="text-rose-600 italic text-sm leading-relaxed">
            Plasmar los principales datos y estudios que hemos realizado, así como las fuentes de origen
            de los datos y sus técnicas y herramientas utilizadas. La formación específica o la entrega del
            mentor residente de "Herramientas estratégicas y digitales para startups" os brindará
            numerosos enlaces y herramientas para poder realizar este apartado. Visita la carpeta de
            recursos compartidos del coworking.
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Estudios Cuantitativos Realizados
            </label>
            <textarea
              className="w-full min-h-[200px] px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-vertical"
              value={estudiosCuantitativos}
              onChange={(e) => setEstudiosCuantitativos(e.target.value)}
              placeholder="Describe los estudios cuantitativos realizados, fuentes, técnicas y herramientas..."
            />
          </div>
        </div>

        {/* 3.2.1.2. Cuantificación del mercado objetivo */}
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-teal-600">3.2.1.2. Cuantificación del mercado objetivo</h4>

          <div className="text-rose-600 italic text-sm leading-relaxed">
            El tamaño de mercado es una variable clave para comprender el potencial de un proyecto y su
            posible recorrido, además de ser un dato decisivo a hora de encontrar inversores.
            A tenor de los datos de los estudios anteriores definir el TAM-SAM-SOM de nuestro
            producto/servicio.
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Cuantificación TAM-SAM-SOM
            </label>
            <textarea
              className="w-full min-h-[200px] px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-vertical"
              value={cuantificacionMercado}
              onChange={(e) => setCuantificacionMercado(e.target.value)}
              placeholder="Define el TAM, SAM y SOM de tu producto/servicio basado en los estudios anteriores..."
            />
          </div>

          <div className="grid grid-cols-3 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                TAM (Total Addressable Market) - Millones €
              </label>
              <input
                type="number"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                value={tam}
                onChange={(e) => setTam(Number(e.target.value) || 0)}
                placeholder="0"
                min="0"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                SAM (Serviceable Addressable Market) - Millones €
              </label>
              <input
                type="number"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                value={sam}
                onChange={(e) => setSam(Number(e.target.value) || 0)}
                placeholder="0"
                min="0"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                SOM (Serviceable Obtainable Market) - Unidades
              </label>
              <input
                type="number"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                value={som}
                onChange={(e) => setSom(Number(e.target.value) || 0)}
                placeholder="0"
                min="0"
              />
            </div>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400">
            <p className="text-blue-800 text-sm">
              <strong>Nota:</strong> Incluye la imagen del diagrama TAM-SAM-SOM si está disponible.
            </p>
            <img
              src="/tam_sam_som.jpg"
              alt="TAM-SAM-SOM Diagram"
              className="mt-4 max-w-full h-auto rounded-lg shadow-sm"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>
        </div>
      </div>

      {/* 3.2.1.3. Análisis PESTEL */}
      <div className="space-y-4">
        <h4 className="text-lg font-semibold text-teal-600">3.2.1.3. Análisis PESTEL</h4>

        <div className="text-rose-600 italic text-sm leading-relaxed">
          El análisis PESTEL (o PESTLE) es un instrumento de planificación estratégica. Es el punto de
          partida del análisis de tu startup, y busca que contestemos a algunas de las siguientes
          preguntas:
          - ¿Cuál es la situación política del país y cómo puede afectar a la industria?
          - ¿Cuáles son los factores económicos predominantes?
          - ¿Qué importancia tiene la cultura en el mercado y cuáles son sus determinantes?
          - ¿Qué innovaciones tecnológicas pueden aparecer y afectar la estructura del mercado?
          - ¿Existen legislaciones vigentes que regulen la industria o puede haber algún cambio en
          esta normativa?
          - ¿Cuáles son las preocupaciones ambientales para la industria?

          Todo ello se desglosa en diferentes factores: and add the pestel.jpg picture from public then continue with El estudio de cada uno de los puntos anteriores ha de centrarse en los siguientes ámbitos de
          actuación:
          1. Políticos. Aquellos factores asociados a la clase política que puedan determinar e influir en
          la actividad de la empresa en el futuro:
          o Las diferentes políticas de los gobiernos locales, nacionales, continentales e incluso
          mundiales. Es importante entender la globalidad de lo que ocurre y sus relaciones
          o Las subvenciones públicas dependientes de los gobiernos
          o La política fiscal de los diferentes países
          o Las modificaciones en los tratados comerciales
          o Posibles cambios de partidos políticos en los gobiernos, y sus ideas sobre la sociedad y
          la empresa
          2. Económicos. Consiste en analizar, pensar y estudiar sobre las cuestiones económicas
          actuales y futuras nos pueden afectar en la ejecución de nuestra estrategia. Hay que pensar en
          cuestiones como las siguientes:
          o Los ciclos económicos de nuestro país, y además, los ciclos económicos de otros países
          en los que ya trabajamos o que son de potencial interés.
          o Las políticas económicas del gobierno
          o Los tipos de interés
          o La inflación y los niveles de renta
          o La segmentación en clases económicas de la población y posibles cambios

          o Los factores macroeconómicos propios de cada país
          o Los tipos de cambio o el nivel de inflación que han de ser tenidos en cuenta para la
          definición de los objetivos económicos de la empresa.
          o La tasa de desempleo

          3. Socioculturales. En este caso, lo que nos interesa reflexionar es sobre qué elementos de la
          sociedad pueden afectar en nuestro proyecto y cómo están cambiando (porque seguro que
          están cambiando). Buscamos identificar tendencias en la sociedad actual. Hay que pensar en
          cuestiones como las siguientes:
          o Cambios en los gustos o en las modas que repercutan en el nivel de consumo
          o Cambios en el nivel de ingresos
          o La conciencia por la salud
          o Cambios en la forma en que nos comunicamos o nos relacionamos
          o Cambios en el nivel poblacional, tanto a nivel de natalidad, como de mortalidad o
          esperanza de vida
          o Rasgos religiosos de interés

          4. Tecnológicos. Este punto es más complejo, puesto que, aunque los cambios tecnológicos
          siempre han existido, la velocidad con la que se producen hoy día es realmente vertiginosa.
          Nos interesa la reflexión sobre como las tecnologías que están apareciendo hoy pueden
          cambiar la sociedad en un futuro próximo. Sobre todo, es interesante el estudio de aquellos
          factores que más nos pueden afectar. Hay que pensar en cuestiones como las siguientes:
          o Los agentes que promueven la innovación de las TIC
          o La inversión en I + D de los países o continentes
          o La aparición de nuevas tecnologías relacionadas con la actividad de la empresa que
          puedan provocar algún tipo de innovación
          o La aparición de tecnologías disruptivas que cambien las reglas del juego de muchos
          sectores
          o La promoción del desarrollo tecnológico que llevará a la empresa a integrar dichas
          variables dentro de su estrategia competitiva
          o Cambios en los usos de la energía y consecuencias
          o Nuevas formas de producción y distribución
          o Velocidad de los cambios, y acortamiento de los plazos de obsolescencia

          5. Ecológicos. Estos factores pueden parecer que a priori sólo afectan a las empresas de
          sectores muy específicos, pero en realidad es todo lo contrario. Nos interesa estar al tanto no
          sólo sobre los posibles cambios normativos referidos a la ecología, sino también en cuanto a la
          consciencia social de este movimiento. Hay que reflexionar sobre cuestiones como las
          siguientes:
          o Leyes de protección medioambiental
          o Regulación sobre el consumo de energía y el reciclaje de residuos
          o Preocupación por el calentamiento global
          o Concienciación social ecológica actual y futura

          o Preocupación por la contaminación y el cambio climático

          6. Legales. Estos factores se refieren a todos aquellos cambios en la normativa legal
          relacionada con nuestro proyecto, que le puede afectar de forma positiva o negativa. Por
          supuesto, si estamos inmersos en un negocio internacional, nos interesará estudiar los
          aspectos legales tanto del país de origen como de destino. Deberemos estudiar sobre
          cuestiones como las siguientes:
          o Licencias, permisos de apertura, cumplimiento en materia de protección de datos,
          industria, sanidad, urbanismo….
          o Leyes sobre el empleo
          o Derechos de propiedad intelectual
          o Leyes de salud y seguridad laboral
          o Sectores protegidos o regulados
        </div>

        <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400 mb-4">
          <img
            src="/pestel.jpg"
            alt="Análisis PESTEL"
            className="max-w-full h-auto rounded-lg shadow-sm mb-4"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Análisis PESTEL
          </label>
          <textarea
            className="w-full min-h-[400px] px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-vertical"
            value={analisisPestel}
            onChange={(e) => setAnalisisPestel(e.target.value)}
            placeholder="Realiza aquí tu análisis PESTEL siguiendo la guía proporcionada..."
          />
        </div>
      </div>
    </div>
  );
};

export default Section_3;