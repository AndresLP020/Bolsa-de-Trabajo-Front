# Neon Rain Animation

Una recreación del efecto de lluvia neón usando Next.js y Canvas API.

## Características

- ✨ Animación de lluvia con efecto neón cyan/azul
- 💧 Gotas de lluvia que caen verticalmente con diferentes velocidades y tamaños
- 💫 Anillos neón que aparecen cuando las gotas tocan el suelo
- 🌊 Ondas secundarias para mayor realismo
- 📱 Responsive y optimizado para diferentes tamaños de pantalla
- ⚡ Animación fluida usando requestAnimationFrame

## Tecnologías utilizadas

- Next.js 14
- TypeScript
- Canvas API
- CSS-in-JS

## Instalación y uso

1. Instala las dependencias:
```bash
npm install
```

2. Ejecuta el servidor de desarrollo:
```bash
npm run dev
```

3. Abre [http://localhost:3000](http://localhost:3000) en tu navegador

## Estructura del proyecto

```
Front/
├── src/
│   └── app/
│       ├── layout.tsx      # Layout principal
│       ├── page.tsx        # Componente de animación
│       └── globals.css     # Estilos globales
├── package.json
├── tsconfig.json
└── next.config.js
```

## Personalización

Puedes personalizar la animación modificando estos parámetros en `page.tsx`:

- **Número de gotas**: Cambia el valor en el bucle `for (let i = 0; i < 150; i++)`
- **Velocidad de lluvia**: Modifica `Math.random() * 6 + 3`
- **Tamaño de anillos**: Ajusta `Math.random() * 40 + 25`
- **Colores**: Cambia los valores RGB en `rgba(0, 255, 255, ...)`

## Efectos implementados

1. **Gotas de lluvia**: Líneas verticales con gradiente y efecto glow
2. **Anillos principales**: Círculos que se expanden al impactar
3. **Ondas secundarias**: Efectos sutiles adicionales
4. **Desvanecimiento**: Trail effect para mayor fluidez
5. **Variación**: Diferentes tamaños, velocidades y opacidades

## Optimización

- Uso eficiente de Canvas API
- RequestAnimationFrame para animación suave
- Gestión de memoria para arrays de partículas
- Responsive design con clamp() para texto

---

Inspirado en el efecto de lluvia neón de James Code Lab