import React, { useState } from 'react';

const Section_3_8_1_Inputs: React.FC = () => {
  const [costesFijos, setCostesFijos] = useState({
    telefonia: 40,
    alojamiento: 100,
    asesoria: 80,
    mantenimiento: 30,
    imprevistos: 19,
  });

  const [recursosHumanos, setRecursosHumanos] = useState({
    seguridadSocial: 86,
  });

  const [inversionesIniciales, setInversionesIniciales] = useState({
    equipos: 3000,
    tesoreria: 1200,
    constitucion: 0,
    establecimiento: 0,
  });

  const [costesVariables, setCostesVariables] = useState({
    usuariosMarketplace: 0.82,
  });

  const handleInputChange = (group: string, field: string, value: number) => {
    switch (group) {
      case 'costesFijos':
        setCostesFijos({ ...costesFijos, [field]: value });
        break;
      case 'recursosHumanos':
        setRecursosHumanos({ ...recursosHumanos, [field]: value });
        break;
      case 'inversionesIniciales':
        setInversionesIniciales({ ...inversionesIniciales, [field]: value });
        break;
      case 'costesVariables':
        setCostesVariables({ ...costesVariables, [field]: value });
        break;
      default:
        break;
    }
  };

  return (
    <div className="space-y-6 bg-gray-50 p-6 rounded-lg">
      <p className="text-rose-500 italic text-sm">
        En este apartado debes desglosar todos los costes fijos y variables de tu proyecto, tanto iniciales como recurrentes.
      </p>

      {/* Costes Fijos Mensuales */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold">Costes Fijos Mensuales (Año 0)</h3>
        {Object.entries(costesFijos).map(([key, value]) => (
          <div key={key}>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {key === 'telefonia' && 'Telefonía / Internet / Comunicaciones'}
              {key === 'alojamiento' && 'Alojamiento y servicios web'}
              {key === 'asesoria' && 'Asesoría y profesionales independientes'}
              {key === 'mantenimiento' && 'Mantenimiento y reparaciones'}
              {key === 'imprevistos' && 'Otros gastos imprevistos'}
            </label>
            <input
              type="number"
              value={value}
              onChange={(e) => handleInputChange('costesFijos', key, parseFloat(e.target.value))}
              className="w-full px-3 py-2 border rounded bg-white"
            />
          </div>
        ))}
      </div>

      {/* Recursos Humanos */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold">Recursos Humanos (Año 0)</h3>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Seguridad Social (RETA bonificada, socia gestora)
          </label>
          <input
            type="number"
            value={recursosHumanos.seguridadSocial}
            onChange={(e) => handleInputChange('recursosHumanos', 'seguridadSocial', parseFloat(e.target.value))}
            className="w-full px-3 py-2 border rounded bg-white"
          />
        </div>
      </div>

      {/* Inversiones Iniciales */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold">Inversiones Iniciales (Año 0)</h3>
        {Object.entries(inversionesIniciales).map(([key, value]) => (
          <div key={key}>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {key === 'equipos' && 'Equipos informáticos (ordenadores, etc.)'}
              {key === 'tesoreria' && 'Tesorería inicial'}
              {key === 'constitucion' && 'Gastos de constitución'}
              {key === 'establecimiento' && 'Gastos de establecimiento'}
            </label>
            <input
              type="number"
              value={value}
              onChange={(e) => handleInputChange('inversionesIniciales', key, parseFloat(e.target.value))}
              className="w-full px-3 py-2 border rounded bg-white"
            />
          </div>
        ))}
      </div>

      {/* Costes Variables */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold">Costes Variables (por unidad de producto)</h3>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Usuarios registrados marketplace (coste unitario en €)
          </label>
          <input
            type="number"
            value={costesVariables.usuariosMarketplace}
            onChange={(e) => handleInputChange('costesVariables', 'usuariosMarketplace', parseFloat(e.target.value))}
            className="w-full px-3 py-2 border rounded bg-white"
          />
        </div>
      </div>
    </div>
  );
};

export default Section_3_8_1_Inputs;