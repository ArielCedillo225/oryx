# OryxDev

Sitio web corporativo y portafolio interactivo de **OryxDev**, un estudio de desarrollo de software especializado en aplicaciones web, plataformas SaaS, e-commerce, telemetría IoT y QA engineering.

## Características

- **Identidad visual OryxDev**: Paleta oscura moderna (`#0B1220`, `#2563EB`, `#22D3EE`, `#F8FAFC`, `#94A3B8`) con tipografías **Space Grotesk** y **Manrope** y logo SVG integrado.
- **Diseño 100% responsive**: Adaptado a escritorio, tablet y móvil con menú desplegable interactivo.
- **Portafolio filtrable con modal de detalle**: Proyectos clasificados por categoría (*Web & SaaS*, *E-Commerce*, *IoT & Datos*, *Gobierno & Enterprise*, *Upwork Dev*) con métricas de impacto y enlaces en vivo.
- **Reseñas verificadas de Upwork**: Sección dedicada con calificación promedio `5.0★` y filtro entre reseñas calificadas y contratos completados.
- **Trayectoria y contacto**: Resumen técnico, reconocimientos, línea de tiempo de experiencia y formulario de consulta.

## Stack Tecnológico

- **React 19**
- **Vite 8**
- **Lucide React** (iconografía)
- **CSS personalizado** con variables de tema

## Estructura del Proyecto

```text
oryxdev/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── OryxLogo.jsx
│   │   └── ProjectModal.jsx
│   ├── data/
│   │   └── oryxData.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Instalación y Uso

1. Instalar dependencias:

```bash
npm install
```

2. Iniciar el servidor de desarrollo:

```bash
npm run dev
```

3. Compilar para producción:

```bash
npm run build
```

4. Previsualizar el build de producción:

```bash
npm run preview
```

## Licencia

© OryxDev. Todos los derechos reservados.
