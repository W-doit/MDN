# MDN - Aplicación de Modelo de Negocio

Aplicación web profesional y minimalista en React (Vite), TypeScript y Tailwind CSS, en español, para ayudar a los usuarios a completar un modelo de negocio siguiendo la estructura oficial del documento "Plantilla Modelo de Negocio".

## Características
- Sidebar persistente con toda la jerarquía de secciones del modelo de negocio, colapsable y navegable.
- Área principal con título, texto de orientación y modos de entrada (formulario) y vista previa.
- Pantalla de bienvenida para ingresar nombre del negocio y logo.
- Toggle global para cambiar entre modo "Editar" y "Vista previa".
- Persistencia de datos en localStorage.
- **Business Model Canvas** interactivo con los 9 bloques fundamentales:
  - Modo entrada: Formularios editables con persistencia en localStorage
  - Modo visualización: Infografía visual con paleta de colores pastel
- Análisis de mercado con visualizaciones TAM-SAM-SOM, matriz PESTEL.
- Mapas de stakeholders con matrices de poder/interés e impacto/influencia.
- Buyer personas con diagramas y plantillas editables.
- Plan económico-financiero con tablas y gráficos de inversiones, costes y métricas.
- Diseño minimalista, profesional y accesible.
- Arquitectura escalable con componentes individuales por sección.
- Todo el contenido y la interfaz en español.

## Estructura del Proyecto
```
MDN/
├── node_modules/
├── public/
│   └── ...
├── src/
│   ├── components/
│   │   ├── Sidebar.tsx
│   │   ├── SectionRenderer.tsx
│   │   ├── WelcomeScreen.tsx
│   │   ├── Section_1.tsx
│   │   ├── Section_2.tsx
│   │   ├── Section_3.tsx
│   │   ├── BMCInputs.tsx
│   │   └── BMCOutput.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## Instalación y ejecución

1. Instala las dependencias:
   ```sh
   npm install
   ```
2. Inicia el servidor de desarrollo:
   ```sh
   npm run dev
   ```
3. Abre tu navegador en [http://localhost:5173](http://localhost:5173) para ver la aplicación.

## Personalización
- Para agregar o modificar secciones, edita el componente `Sidebar.tsx` y crea nuevos componentes en `src/components/`.
- Los estilos se configuran en `tailwind.config.js` y `index.css`.

## Notas
- Este proyecto es solo la estructura base. La lógica de formularios, persistencia y vistas previas se debe implementar según los requisitos específicos.
- Todo el texto y las instrucciones deben mantenerse en español para coherencia y accesibilidad.

---
Desarrollado con ❤️ por el equipo W-DOIT.
