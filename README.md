# Monigotes

Base estática de una celebración digital compartida del Año Viejo ecuatoriano, con Astro, React y TypeScript.

## Desarrollo local

Desde una copia limpia, entra en el directorio `monigotes`. Usa Node.js 24. Si tienes `nvm`, ejecuta `nvm install` y `nvm use` para usar la versión fijada en `.nvmrc`. Corepack usa la versión de pnpm fijada en `package.json`.

```sh
corepack enable pnpm
pnpm install --frozen-lockfile
pnpm run dev
```

Abre <http://localhost:4321> (o la URL que indique Astro) y comprueba la portada. La maqueta de torre y calle funciona mediante enlaces y fragmentos, sin WebGL; los paneles usan controles nativos del navegador. La galería provisional está en `/?vista=galeria` y tiene una ruta de respaldo en `/galeria/`; la información provisional de la tradición está en `/tradicion/`.

## Comprobaciones

```sh
pnpm run check
pnpm run format:check
pnpm run lint
pnpm run build
pnpm run test
pnpm run preview
```

`check` comprueba los tipos de Astro y TypeScript; `format:check` verifica el formato sin cambiar archivos; `lint` ejecuta ESLint. `build` genera el sitio estático en `dist/`, incluidas las páginas de inicio, galería y tradición. `test` valida el contenido y las rutas compiladas, así que ejecútalo después de `build`. Detén el servidor de desarrollo antes de usar `preview` y abre la URL indicada para comprobar la página compilada.

Las rutas viven en `src/pages/`, los componentes React en `src/components/` y los estilos compartidos en `src/styles/`. El componente de bienvenida se renderiza en HTML estático sin hidratarse; la navegación principal y la escena funcionan sin JavaScript. Si JavaScript está desactivado, la galería conserva una ruta estática accesible en `/galeria/`.
