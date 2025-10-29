import React from "react";

interface WelcomeScreenProps {
  onStart: (name: string, logo: File | null) => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  const [nombre, setNombre] = React.useState("Wdoit");
  const [logo, setLogo] = React.useState<File | null>(null);

  const handleStart = () => {
    onStart(nombre, logo);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-50 to-indigo-100">
      <div className="max-w-md w-full mx-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Guía Práctica</h1>
            <h2 className="text-2xl font-semibold text-teal-600 mb-6">Bienvenido a Modelo de Negocio</h2>
            <p className="text-gray-600 mb-8">
              Complete su modelo de negocio paso a paso con nuestra guía estructurada.
            </p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 text-left">
                Nombre del negocio
              </label>
              <input
                type="text"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-colors"
                value={nombre}
                onChange={e => setNombre(e.target.value)}
                placeholder="Wdoit"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 text-left">
                Logo (opcional)
              </label>
              <div className="relative">
                <input
                  type="file"
                  accept="image/*"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-colors file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-teal-50 file:text-teal-700 hover:file:bg-teal-100"
                  onChange={e => setLogo(e.target.files?.[0] || null)}
                />
              </div>
            </div>

            <button
              className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
              onClick={handleStart}
              disabled={!nombre.trim()}
            >
              Comenzar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;
