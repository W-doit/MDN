import React from "react";
import { ModeProvider } from "./context/ModeContext";
import Sidebar from "./components/Sidebar";
import SectionRenderer from "./components/SectionRenderer";
import WelcomeScreen from "./components/WelcomeScreen";

const App: React.FC = () => {
  const [mode, setMode] = React.useState<'entrada' | 'visualizacion'>('entrada');
  const [selectedSection, setSelectedSection] = React.useState("");
  const [started, setStarted] = React.useState(false);
  const [businessName, setBusinessName] = React.useState("Wdoit");
  const [logo, setLogo] = React.useState<File | null>(null);
  const sections = ["1", "2", "3A", "3B", "4", "5", "6", "7", "8", "9"];
  const [currentSectionIndex, setCurrentSectionIndex] = React.useState(0);

  React.useEffect(() => {
    const handleNavigation = (event: Event) => {
      const customEvent = event as CustomEvent;
      console.log("Navigate event received:", customEvent.detail);
      const { section } = customEvent.detail;
      const index = sections.indexOf(section);
      if (index !== -1) {
        console.log("Updating section to:", section);
        setCurrentSectionIndex(index);
        setSelectedSection(section);
      }
    };

    window.addEventListener('navigate', handleNavigation as EventListener);
    return () => {
      window.removeEventListener('navigate', handleNavigation as EventListener);
    };
  }, [sections]);

  React.useEffect(() => {
    const index = sections.indexOf(selectedSection);
    if (index !== -1 && index !== currentSectionIndex) {
      setCurrentSectionIndex(index);
    }
  }, [selectedSection, sections, currentSectionIndex]);

  const handleStart = (name: string, logoFile: File | null) => {
    setBusinessName(name);
    setLogo(logoFile);
    setStarted(true);
  };

  const handleNext = () => {
    if (currentSectionIndex < sections.length - 1) {
      setCurrentSectionIndex(currentSectionIndex + 1);
      setSelectedSection(sections[currentSectionIndex + 1]);
    }
  };

  const handlePrevious = () => {
    if (currentSectionIndex > 0) {
      setCurrentSectionIndex(currentSectionIndex - 1);
      setSelectedSection(sections[currentSectionIndex - 1]);
    }
  };

  return (
    <ModeProvider>
      <div className="min-h-screen flex bg-gray-50 font-sans">
        <Sidebar selectedSection={selectedSection} setSelectedSection={setSelectedSection} started={started} />
        <div className="flex-1 flex flex-col">
          <header className="flex justify-between items-center p-4 border-b bg-white">
            <div className="flex items-center space-x-4">
              {started && (
                <>
                  <img
                    src={logo ? URL.createObjectURL(logo) : "/logo.jpg"}
                    alt="Logo"
                    className="h-20 w-20 object-contain rounded"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                  <h1 className="text-3xl font-semibold text-gray-800">{businessName}</h1>
                </>
              )}
            </div>
            <div className="flex space-x-2">
              <button
                className={`px-4 py-2 rounded text-white font-semibold ${mode === "entrada" ? "bg-teal-600" : "bg-gray-400"}`}
                onClick={() => setMode("entrada")}
              >
                Entrada de Datos
              </button>
              <button
                className={`px-4 py-2 rounded text-white font-semibold ${mode === "visualizacion" ? "bg-teal-600" : "bg-gray-400"}`}
                onClick={() => setMode("visualizacion")}
              >
                Visualización
              </button>
            </div>
          </header>
          <main className="flex-1 p-8 overflow-y-auto">
            {!started ? (
              <WelcomeScreen onStart={handleStart} />
            ) : (
              <>
                <div className="flex justify-between items-center mb-4">
                  <button
                    className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                    onClick={handlePrevious}
                    disabled={currentSectionIndex === 0}
                  >
                    ← Previous
                  </button>
                  <h2 className="text-xl font-bold">{sections[currentSectionIndex]}</h2>
                  <button
                    className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                    onClick={handleNext}
                    disabled={currentSectionIndex === sections.length - 1}
                  >
                    Next →
                  </button>
                </div>
                <SectionRenderer section={sections[currentSectionIndex]} mode={mode} />
              </>
            )}
          </main>
        </div>
      </div>
    </ModeProvider>
  );
};

export default App;
