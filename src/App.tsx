import React from "react";
import Sidebar from "./components/Sidebar";
import SectionRenderer from "./components/SectionRenderer";
import WelcomeScreen from "./components/WelcomeScreen";

const App: React.FC = () => {
  const [mode, setMode] = React.useState<'entrada' | 'visualizacion'>('entrada');
  const [selectedSection, setSelectedSection] = React.useState("");
  const [started, setStarted] = React.useState(false);
  const [businessName, setBusinessName] = React.useState("Wdoit");
  const [logo, setLogo] = React.useState<File | null>(null);

  const handleStart = (name: string, logoFile: File | null) => {
    setBusinessName(name);
    setLogo(logoFile);
    setStarted(true);
  };

  return (
    <div className="min-h-screen flex bg-gray-50 font-sans">
      <Sidebar selectedSection={selectedSection} setSelectedSection={setSelectedSection} started={started} />
      <div className="flex-1 flex flex-col">
        <header className="flex justify-between items-center p-4 border-b bg-white">
          <div className="flex items-center space-x-4">
            <img
              src={logo ? URL.createObjectURL(logo) : "/logo.jpg"}
              alt="Logo"
              className="h-10 w-10 object-contain rounded"
              onError={(e) => {
                // Fallback if logo doesn't exist
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
            <h1 className="text-xl font-semibold text-gray-800">{businessName}</h1>
          </div>
          <div className="flex space-x-2">
            <button
              className={`px-4 py-2 rounded text-white font-semibold ${mode === 'entrada' ? 'bg-teal-600' : 'bg-gray-400'}`}
              onClick={() => setMode('entrada')}
            >
              Entrada de Datos
            </button>
            <button
              className={`px-4 py-2 rounded text-white font-semibold ${mode === 'visualizacion' ? 'bg-teal-600' : 'bg-gray-400'}`}
              onClick={() => setMode('visualizacion')}
            >
              Visualización
            </button>
          </div>
        </header>
        <main className="flex-1 p-8 overflow-y-auto">
          {!started ? (
            <WelcomeScreen onStart={handleStart} />
          ) : (
            <SectionRenderer section={selectedSection} mode={mode} />
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
