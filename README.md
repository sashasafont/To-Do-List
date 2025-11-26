# To-Do List Application

Este proyecto es una aplicación web de lista de tareas (To-Do List) que permite a los usuarios gestionar sus tareas de manera eficiente. La aplicación está diseñada con un enfoque moderno y minimalista, utilizando tecnologías web estándar.

## Estructura del Proyecto

El proyecto está organizado de la siguiente manera:

```
todo-list-app
├── src
│   ├── index.html        # Estructura visual de la aplicación
│   ├── styles
│   │   └── style.css     # Estilos de la aplicación
│   ├── scripts
│   │   └── app.js        # Lógica de la aplicación
│   └── types
│       └── index.ts      # Definiciones de tipos (opcional)
├── package.json          # Configuración de npm
├── tsconfig.json         # Configuración de TypeScript
└── README.md             # Documentación del proyecto
```

## Descripción de Archivos

- **src/index.html**: Contiene la estructura visual de la aplicación, incluyendo un campo de texto para añadir tareas, un botón para agregar tareas y un contenedor para mostrar la lista de tareas.
  
- **src/styles/style.css**: Define los estilos de la aplicación, utilizando un diseño moderno y minimalista con flexbox, asegurando que sea responsivo.

- **src/scripts/app.js**: Contiene la lógica de la aplicación, implementando funciones para añadir tareas, mostrarlas en la lista, editarlas, marcarlas como completadas y eliminarlas. También gestiona la persistencia de las tareas utilizando localStorage.

- **src/types/index.ts**: Puede contener definiciones de tipos o interfaces que se utilizan en la aplicación, aunque no es estrictamente necesario para el funcionamiento básico.

- **tsconfig.json**: Configuración para TypeScript, especificando las opciones del compilador y los archivos a incluir en la compilación.

- **package.json**: Configuración para npm, donde se listan las dependencias y scripts del proyecto.

## Instrucciones de Uso

1. Clona el repositorio en tu máquina local.
2. Navega al directorio del proyecto.
3. Instala las dependencias utilizando `npm install`.
4. Abre `src/index.html` en tu navegador para ver la aplicación en acción.

## Prompts Utilizados

Durante el desarrollo de esta aplicación, se utilizaron prompts específicos para generar el código necesario, incluyendo la estructura HTML, los estilos CSS y la lógica en JavaScript.

## Limitaciones y Mejoras Futuras

- Actualmente, la aplicación no cuenta con autenticación de usuario.
- Se podría mejorar la interfaz de usuario con animaciones y transiciones.
- Implementar una funcionalidad de arrastrar y soltar para reorganizar las tareas.

¡Disfruta gestionando tus tareas con esta aplicación de To-Do List!