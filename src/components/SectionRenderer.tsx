import React from "react";
import Section_1 from "./Section_1";
import Section_2 from "./Section_2";
import Section_3 from "./Section_3";

interface SectionRendererProps {
  section: string;
  mode: 'entrada' | 'visualizacion';
}

const SectionRenderer: React.FC<SectionRendererProps> = ({ section, mode }) => {
  if (!section) {
    return <div className="text-gray-500">Selecciona una sección en la barra lateral.</div>;
  }

  // Render phase content (multiple sections together)
  if (section === "fase1") {
    return (
      <div className="space-y-12">
        <div>
          <h2 className="text-2xl font-bold text-teal-700 mb-6 border-b pb-2">FASE 1: DISEÑO DEL MODELO DE NEGOCIO</h2>
        </div>
        <Section_1 mode={mode} showTitles={true} />
        <Section_2 mode={mode} showTitles={true} />
      </div>
    );
  }

  // Render specific section components for direct access
  if (section === "1") {
    return <Section_1 mode={mode} />;
  }

  if (section === "2") {
    return <Section_2 mode={mode} />;
  }

  if (section === "3") {
    return <Section_3 mode={mode} />;
  }

  // Default placeholder for other sections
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
};

export default SectionRenderer;
