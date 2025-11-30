import React, { useState } from 'react';

interface Section5Props {
  mode: 'entrada' | 'visualizacion';
}

const Section_5: React.FC<Section5Props> = ({ mode }) => {
  const [formData, setFormData] = useState({
    mapaProcesos: `1. Detección de necesidades: entrevistas con asociaciones/autónomos para identificar pain points.

2. Validación: MVP rápido + prueba gratuita con colectivo.

3. Desarrollo: app personalizada (low-code), 100% móvil, simple.

4. Entrega y formación: instalación + acompañamiento humano (CEO o freelancer).

5. Soporte postventa: WhatsApp/email durante primeros 30 días.

6. Escalabilidad: si funciona, repetir modelo o automatizar parte del proceso.`,
    planAnual: `Q1: Lanzar MVP registro jornada + gestión coros.

Q2: Validar con 10 clientes piloto. Recoger feedback.

Q3: Ajustar apps. Iniciar Kit Digital.

Q4: Escalar a 30+ clientes. Incorporar primeras desarrolladoras.`,
    ingenieria: `Usamos herramientas low-code como Bubble o Adalo para desarrollar apps rápidamente. Backend: Firebase. Diseño: Figma. Metodología ágil (sprints de 1–2 semanas). Prototipo en 3 días, MVP en 7. Validación continua con cliente.`,
    proveedores: `• Google Cloud / Firebase: hosting y base de datos.
• Figma: diseño UX/UI.
• Holded: facturación.
• Freelancers (CodeOp): desarrollo técnico.
• Asesoría fiscal: gestión contable.`,
    aprovisionamiento: `No hay inventario físico. El talento freelance se contrata solo cuando hay proyecto confirmado (just-in-time). Las herramientas SaaS son suscripciones mensuales.`,
    fabricacion: `1. Escucha activa → 2. Prototipo en Figma → 3. Desarrollo en low-code → 4. Prueba con cliente → 5. Entrega + formación → 6. Soporte inicial. Todo en 7–10 días.`,
    almacenamiento: `Almacenamiento 100% en la nube (Firebase). Coste incluido en suscripción (~100 €/mes). Escalable automáticamente.`,
    logistica: `No hay logística física. Distribución digital: enlace de descarga, Play Store, App Store o PWA.`,
    postventa: `• Soporte incluido: 30 días gratis tras entrega.
• Tiempo de respuesta: < 24h en días laborables.
• Garantía: 90 días contra bugs críticos.
• Canal: WhatsApp empresarial o email.`
  });

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>, field: string) => {
    setFormData({ ...formData, [field]: e.target.value });
  };

  const renderBlock = (title: string, guide: string, field: keyof typeof formData) => (
    <div className="p-4 bg-gray-50 rounded-lg mb-6">
      <h3 className="font-bold mb-2">{title}</h3>
      <p className="text-rose-500 italic text-sm mb-2">{guide}</p>
      <textarea
        className="w-full min-h-[10rem] p-4 rounded-lg bg-gray-100"
        value={formData[field]}
        onChange={(e) => handleChange(e, field)}
      />
    </div>
  );

  if (mode === 'visualizacion') {
    return (
      <div className="space-y-8">
        <div>
          <h3 className="text-xl font-semibold text-teal-700 mb-4">5.1. Mapa de Procesos</h3>
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="text-gray-800 whitespace-pre-wrap">{formData.mapaProcesos}</p>
          </div>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-teal-700 mb-4">5.2.1. Plan anual de trabajos</h3>
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="text-gray-800 whitespace-pre-wrap">{formData.planAnual}</p>
          </div>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-teal-700 mb-4">5.2.2. Ingeniería y desarrollo del producto</h3>
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="text-gray-800 whitespace-pre-wrap">{formData.ingenieria}</p>
          </div>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-teal-700 mb-4">5.2.3. Proveedores</h3>
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="text-gray-800 whitespace-pre-wrap">{formData.proveedores}</p>
          </div>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-teal-700 mb-4">5.2.4. Sistema de aprovisionamiento</h3>
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="text-gray-800 whitespace-pre-wrap">{formData.aprovisionamiento}</p>
          </div>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-teal-700 mb-4">5.2.5. Sistema de fabricación</h3>
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="text-gray-800 whitespace-pre-wrap">{formData.fabricacion}</p>
          </div>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-teal-700 mb-4">5.2.6. Sistema de almacenamiento</h3>
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="text-gray-800 whitespace-pre-wrap">{formData.almacenamiento}</p>
          </div>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-teal-700 mb-4">5.2.7. Logística</h3>
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="text-gray-800 whitespace-pre-wrap">{formData.logistica}</p>
          </div>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-teal-700 mb-4">5.2.8. Servicio postventa y garantías</h3>
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="text-gray-800 whitespace-pre-wrap">{formData.postventa}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {renderBlock("5.1. Mapa de Procesos", "Plasma aquí los procesos clave de tu negocio. Ej: detección de necesidades, desarrollo, validación, entrega, soporte.", "mapaProcesos")}
      {renderBlock("5.2.1. Plan anual de trabajos", "Indica las actividades clave por trimestre o mes.", "planAnual")}
      {renderBlock("5.2.2. Ingeniería y desarrollo del producto", "Tecnologías, metodología, prototipado...", "ingenieria")}
      {renderBlock("5.2.3. Proveedores", "Listado de proveedores clave.", "proveedores")}
      {renderBlock("5.2.4. Sistema de aprovisionamiento", "¿Cómo gestionas recursos? ¿Just-in-time?", "aprovisionamiento")}
      {renderBlock("5.2.5. Sistema de fabricación", "Proceso de creación del producto/servicio.", "fabricacion")}
      {renderBlock("5.2.6. Sistema de almacenamiento", "Capacidad, coste, tipo.", "almacenamiento")}
      {renderBlock("5.2.7. Logística", "¿Hay envíos físicos? ¿Distribución?", "logistica")}
      {renderBlock("5.2.8. Servicio postventa y garantías", "Soporte, garantías, SLA.", "postventa")}
    </div>
  );
};

export default Section_5;