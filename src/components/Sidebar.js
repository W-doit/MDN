import React from "react";
const sections = [
    {
        id: "fase1",
        title: "FASE 1: DISEÑO DEL MODELO DE NEGOCIO",
        expanded: false,
        children: [
            {
                id: "1",
                title: "1. ANTECEDENTES, PERFIL E HISTORIA DE LA COMPAÑÍA",
                children: [
                    { id: "1.1", title: "1.1. Descripción del Proyecto" },
                    { id: "1.2", title: "1.2. Antecedentes del Proyecto" },
                ],
            },
            {
                id: "2",
                title: "2. OBJETIVOS ESTRATÉGICOS",
                children: [
                    { id: "2.1", title: "2.1. Propósito" },
                    { id: "2.2", title: "2.2. Misión" },
                    { id: "2.3", title: "2.3. Visión" },
                    { id: "2.4", title: "2.4. Valores" },
                ],
            },
            {
                id: "3",
                title: "3. DEFINIR EL MODELO DE NEGOCIO",
                children: [
                    { id: "3.1", title: "3.1. Producto / Servicio" },
                    {
                        id: "3.2",
                        title: "3.2. Mercados, clientes, competencia",
                        children: [
                            {
                                id: "3.2.1",
                                title: "3.2.1. Situación del Mercado",
                                children: [
                                    { id: "3.2.1.1", title: "3.2.1.1. Estudios cuantitativos" },
                                    { id: "3.2.1.2", title: "3.2.1.2. Cuantificación del mercado objetivo" },
                                    { id: "3.2.1.3", title: "3.2.1.3. Análisis PESTEL" },
                                ],
                            },
                            {
                                id: "3.2.2",
                                title: "3.2.2. Clientes",
                                children: [
                                    { id: "3.2.2.1", title: "3.2.2.1. Mapa de Stakeholders" },
                                    { id: "3.2.2.2", title: "3.2.2.2. Buyer Persona" },
                                    { id: "3.2.2.3", title: "3.2.2.3. Mapa de Empatía" },
                                    { id: "3.2.2.4", title: "3.2.2.4. Lienzo de la Propuesta de Valor" },
                                    { id: "3.2.2.5", title: "3.2.2.5. Mapa de la experiencia del cliente" },
                                ],
                            },
                        ],
                    },
                    { id: "3.3", title: "3.3. Solución Planteada" },
                    { id: "3.4", title: "3.4. Lean Model Canvas" },
                    { id: "3.5", title: "3.5. Establecimiento de Objetivos y Resultados Clave (OKR)" },
                ],
            },
        ],
    },
    {
        id: "fase2",
        title: "FASE 2: VALIDACIÓN DEL MODELO DE NEGOCIO",
        expanded: false,
        children: [
            {
                id: "3.6",
                title: "3.6. Validación del Modelo de Negocio por nuestros arquetipos de clientes",
                children: [
                    { id: "3.6.1", title: "3.6.1. Realización de formularios, encuestas y/o entrevistas" },
                    { id: "3.6.2", title: "3.6.2. Resultados de los formularios, encuestas y/o entrevistas" },
                    { id: "3.6.3", title: "3.6.3. Análisis y conclusiones de las respuestas" },
                    { id: "3.6.4", title: "3.6.4. Iteraciones" },
                ],
            },
            {
                id: "3.7",
                title: "3.7. Análisis de la Competencia",
                children: [
                    { id: "3.7.1", title: "3.7.1. Realización del análisis de la competencia" },
                    { id: "3.7.2", title: "3.7.2. Preguntas a responder tras realizar un análisis de la competencia" },
                    { id: "3.7.3", title: "3.7.3. Análisis de las 5 Fuerzas de Porter" },
                ],
            },
            { id: "3.8", title: "3.8. Factores clave de éxito" },
            {
                id: "3.8b",
                title: "3.8. Business Plan Financiero I",
                children: [
                    { id: "3.8.1", title: "3.8.1. Estructura de Costes" },
                    { id: "3.8.2", title: "3.8.2. Proyecciones de ingresos" },
                ],
            },
            {
                id: "3.9",
                title: "3.9. Desarrollo del Lean Marketing Plan",
                children: [
                    { id: "3.9.1", title: "3.9.1. Creación de estrategias basadas en Customer Centric" },
                    { id: "3.9.2", title: "3.9.2. Desarrollo del Lean Marketing Plan" },
                    { id: "3.9.3", title: "3.9.3. Matriz DAFO" },
                    { id: "3.9.4", title: "3.9.4. Matriz CAME" },
                    { id: "3.9.5", title: "3.9.5. Ciclo de Vida del producto" },
                    { id: "3.9.6", title: "3.9.6. Estrategia de posicionamiento en el mercado" },
                    { id: "3.9.7", title: "3.9.7. Estrategias de Marketing Mix" },
                    { id: "3.9.8", title: "3.9.8. Las 9Ps del Marketing Mix" },
                    { id: "3.9.9", title: "3.9.9. Estrategias de Marketing Digital" },
                    { id: "3.9.10", title: "3.9.10. Estrategias de Marketing offline" },
                    { id: "3.9.11", title: "3.9.11. Métricas de valoración CAC / LTV" },
                ],
            },
        ],
    },
    {
        id: "fase3",
        title: "FASE 3 – REALIZACIÓN DE LOS PLANES ESTRATÉGICOS",
        expanded: false,
        children: [
            { id: "4", title: "4. BUSINESS MODEL CANVAS" },
            {
                id: "5",
                title: "5. PLAN DE OPERACIONES",
                children: [
                    { id: "5.1", title: "5.1. Mapa de Procesos" },
                    {
                        id: "5.2",
                        title: "5.2. Desarrollo del Plan de Operaciones",
                        children: [
                            { id: "5.2.1", title: "5.2.1. Plan anual de trabajos" },
                            { id: "5.2.2", title: "5.2.2. Ingeniería y desarrollo del producto" },
                            { id: "5.2.3", title: "5.2.3. Proveedores" },
                            { id: "5.2.4", title: "5.2.4. Sistema de aprovisionamiento" },
                            { id: "5.2.5", title: "5.2.5. Sistema de fabricación" },
                            { id: "5.2.6", title: "5.2.6. Sistema de almacenamiento" },
                            { id: "5.2.7", title: "5.2.7. Logística" },
                            { id: "5.2.8", title: "5.2.8. Servicio postventa y garantías" },
                        ],
                    },
                ],
            },
            {
                id: "6",
                title: "6. PLAN DE RECURSOS HUMANOS",
                children: [
                    { id: "6.1", title: "6.1. Estructura organizativa de la empresa y organigrama" },
                    { id: "6.2", title: "6.2. Salarios según convenio colectivo, horas de contratación, tipos de contrato a realizar y pluses/comisiones por objetivos" },
                    {
                        id: "6.3",
                        title: "6.3. Identificación de los puestos necesarios",
                        children: [
                            { id: "6.3.1", title: "6.3.1. Equipo promotor" },
                            { id: "6.3.2", title: "6.3.2. Otros componentes del staff" },
                        ],
                    },
                    {
                        id: "6.4",
                        title: "6.4. Políticas de Recursos Humanos",
                        children: [
                            { id: "6.4.1", title: "6.4.1. Definir actitudes y aptitudes de cada componente" },
                            { id: "6.4.2", title: "6.4.2. Pautas retributivas" },
                            { id: "6.4.3", title: "6.4.3. Pautas para la formación y el desarrollo" },
                        ],
                    },
                ],
            },
            {
                id: "7",
                title: "7. PLAN JURÍDICO-MERCANTIL",
                children: [
                    { id: "7.1", title: "7.1. Forma jurídica de la empresa" },
                    { id: "7.2", title: "7.2. Accionistas" },
                    { id: "7.3", title: "7.3. Permisos y licencias necesarios para el inicio de la actividad" },
                    { id: "7.4", title: "7.4. Alta en la Seguridad Social" },
                    { id: "7.5", title: "7.5. Asesores externos" },
                    { id: "7.6", title: "7.6. Pacto de socios" },
                    { id: "7.7", title: "7.7. Cumplimiento RGPD" },
                    { id: "7.8", title: "7.8. Modelos de contratos de clientes" },
                    { id: "7.9", title: "7.9. Modelos de presupuestos y facturas realizados" },
                    { id: "7.10", title: "7.10. Modelos de contratos con proveedores" },
                ],
            },
            {
                id: "8",
                title: "8. PLAN DE MARKETING Y VENTAS",
                children: [
                    {
                        id: "8.1",
                        title: "8.1. Plan de Marketing offline",
                        children: [
                            { id: "8.1.1", title: "8.1.1. Producto/Servicio" },
                            { id: "8.1.2", title: "8.1.2. Precio" },
                            { id: "8.1.3", title: "8.1.3. Distribución" },
                            { id: "8.1.4", title: "8.1.4. Promoción" },
                        ],
                    },
                    {
                        id: "8.2",
                        title: "8.2. Estrategias de Marketing online",
                        children: [
                            { id: "8.2.1", title: "8.2.1. Creación de una estrategia digital" },
                            { id: "8.2.2", title: "8.2.2. Creación de una estrategia SEO" },
                            { id: "8.2.3", title: "8.2.3. Creación de una estrategia SEM" },
                            { id: "8.2.4", title: "8.2.4. Creación de una estrategia SMM" },
                            { id: "8.2.5", title: "8.2.5. Creación de una estrategia para eCommerce" },
                            { id: "8.2.6", title: "8.2.6. Creación de una estrategia de Inbound Marketing" },
                            { id: "8.2.7", title: "8.2.7. Creación de estrategias de Growth Hacking Marketing" },
                        ],
                    },
                    {
                        id: "8.3",
                        title: "8.3. Plan de Ventas de la Startup",
                        children: [
                            { id: "8.3.1", title: "8.3.1. Estrategias de investigación en ventas" },
                            { id: "8.3.2", title: "8.3.2. Definir la estrategia de planificación en las ventas" },
                            { id: "8.3.3", title: "8.3.3. Planificar apoyos" },
                        ],
                    },
                    { id: "8.4", title: "8.4. Documentos de salida MK + Ventas" },
                ],
            },
            { id: "9", title: "9. PLAN ECONÓMICO-FINANCIERO" },
            { id: "10", title: "10. RESUMEN EJECUTIVO" },
            { id: "11", title: "11. PRESENTACIÓN DEMODAY" },
        ],
    },
];
function renderSections(sections, selectedSection, setSelectedSection, expandedSections, toggleExpanded, level = 0) {
    return (React.createElement("ul", { className: `${level > 0 ? 'ml-4' : ''}` }, sections.map(section => (React.createElement("li", { key: section.id, className: "mb-1" },
        React.createElement("div", { className: "flex items-center" },
            section.children && section.children.length > 0 && (React.createElement("button", { className: "mr-1 w-4 h-4 flex items-center justify-center text-teal-600 hover:text-teal-800", onClick: () => toggleExpanded(section.id) }, expandedSections.includes(section.id) ? '▼' : '▶')),
            React.createElement("button", { className: `flex-1 text-left px-2 py-1 rounded hover:bg-teal-100 ${selectedSection === section.id ? "bg-teal-200 font-bold" : ""} ${level === 0 ? 'font-semibold text-gray-800' : 'text-sm text-gray-700'}`, onClick: () => {
                    setSelectedSection(section.id);
                    const element = document.getElementById(section.id);
                    if (element) {
                        element.scrollIntoView({ behavior: "smooth" });
                    }
                } }, section.title)),
        section.children && expandedSections.includes(section.id) && renderSections(section.children, selectedSection, setSelectedSection, expandedSections, toggleExpanded, level + 1))))));
}
const Sidebar = ({ selectedSection, setSelectedSection, started }) => {
    const [expandedSections, setExpandedSections] = React.useState([]);
    const toggleExpanded = (id) => {
        setExpandedSections(prev => prev.includes(id)
            ? prev.filter(sectionId => sectionId !== id)
            : [...prev, id]);
    };
    if (!started)
        return null;
    return (React.createElement("aside", { className: "w-80 bg-white border-r min-h-screen p-4 overflow-y-auto" },
        React.createElement("nav", null,
            React.createElement("h2", { className: "text-lg font-semibold mb-4 text-teal-700" }, "Secciones del Modelo de Negocio"),
            renderSections(sections, selectedSection, setSelectedSection, expandedSections, toggleExpanded))));
};
export default Sidebar;
