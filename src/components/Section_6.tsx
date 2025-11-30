import React, { useState } from 'react';

interface Section6Props {
  mode: 'entrada' | 'visualizacion';
}

const Section_6: React.FC<Section6Props> = ({ mode }) => {
  const [formData, setFormData] = useState({
    workforcePlan: '',
    recruitmentStrategy: '',
    trainingPrograms: '',
    performanceMetrics: ''
  });

  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  if (mode === 'visualizacion') {
    return (
      <div className="space-y-8">
        <div>
          <h3 className="text-xl font-semibold text-teal-700 mb-4">Estructura Organizativa de Wdoit</h3>
          <div className="bg-gray-50 p-6 rounded-lg">
            <h4 className="text-lg font-semibold text-gray-700 mb-4">Lean, humana y escalable</h4>
            <div className="space-y-6">
              <div>
                <h5 className="font-bold text-gray-700 mb-2">Fase 1: Arranque (Año 0–12 meses)</h5>
                <ul className="space-y-2 ml-4">
                  <li className="text-gray-800">
                    <span className="font-bold">👩‍💼 Fundadora / CEO:</span> Lidera visión, ventas, calidad, gestión → 100% fija
                  </li>
                  <li className="text-gray-800">
                    <span className="font-bold">👩‍💻 Red de Freelancers:</span> Desarrolladoras UX/UI, Data Scientists, diseñadoras → Contratadas por proyecto
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-white rounded shadow-md space-y-6">
      <h2 className="text-2xl font-bold text-teal-700">HR Plan Input</h2>
      <p className="text-gray-600">Provide details for the HR plan.</p>

      <div>
        <label className="block text-sm font-medium text-gray-700">Workforce Plan</label>
        <textarea
          className="w-full p-3 border rounded-md"
          value={formData.workforcePlan}
          onChange={(e) => handleChange('workforcePlan', e.target.value)}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Recruitment Strategy</label>
        <textarea
          className="w-full p-3 border rounded-md"
          value={formData.recruitmentStrategy}
          onChange={(e) => handleChange('recruitmentStrategy', e.target.value)}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Training Programs</label>
        <textarea
          className="w-full p-3 border rounded-md"
          value={formData.trainingPrograms}
          onChange={(e) => handleChange('trainingPrograms', e.target.value)}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Performance Metrics</label>
        <textarea
          className="w-full p-3 border rounded-md"
          value={formData.performanceMetrics}
          onChange={(e) => handleChange('performanceMetrics', e.target.value)}
        />
      </div>
    </div>
  );
};

export default Section_6;