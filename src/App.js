import React from "react";
import Sidebar from "./components/Sidebar";
import SectionRenderer from "./components/SectionRenderer";
import WelcomeScreen from "./components/WelcomeScreen.tsx";
const App = () => {
    const [mode, setMode] = React.useState('entrada');
    const [selectedSection, setSelectedSection] = React.useState("");
    const [started, setStarted] = React.useState(false);
    const [businessName, setBusinessName] = React.useState("Wdoit");
    const [logo, setLogo] = React.useState(null);
    const handleStart = (name, logoFile) => {
        setBusinessName(name);
        setLogo(logoFile);
        setStarted(true);
    };
    return (React.createElement("div", { className: "min-h-screen flex bg-gray-50 font-sans" },
        React.createElement(Sidebar, { selectedSection: selectedSection, setSelectedSection: setSelectedSection, started: started }),
        React.createElement("div", { className: "flex-1 flex flex-col" },
            React.createElement("header", { className: "flex justify-between items-center p-4 border-b bg-white" },
                React.createElement("div", { className: "flex items-center space-x-4" }, started && (React.createElement(React.Fragment, null,
                    React.createElement("img", { src: logo ? URL.createObjectURL(logo) : "/logo.jpg", alt: "Logo", className: "h-20 w-20 object-contain rounded", onError: (e) => {
                            // Fallback if logo doesn't exist
                            e.target.style.display = 'none';
                        } }),
                    React.createElement("h1", { className: "text-3xl font-semibold text-gray-800" }, businessName)))),
                React.createElement("div", { className: "flex space-x-2" },
                    React.createElement("button", { className: `px-4 py-2 rounded text-white font-semibold ${mode === 'entrada' ? 'bg-teal-600' : 'bg-gray-400'}`, onClick: () => setMode('entrada') }, "Entrada de Datos"),
                    React.createElement("button", { className: `px-4 py-2 rounded text-white font-semibold ${mode === 'visualizacion' ? 'bg-teal-600' : 'bg-gray-400'}`, onClick: () => setMode('visualizacion') }, "Visualizaci\u00F3n"))),
            React.createElement("main", { className: "flex-1 p-8 overflow-y-auto" }, !started ? (React.createElement(WelcomeScreen, { onStart: handleStart })) : (React.createElement(SectionRenderer, { section: selectedSection, mode: mode }))))));
};
export default App;
