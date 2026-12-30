# Monigotes

Base estática de una celebración digital compartida del Año Viejo ecuatoriano, con Astro, React y TypeScript.

## Desarrollo local

Desde una copia limpia, entra en el directorio `monigotes`. Usa Node.js 24. Si tienes `nvm`, ejecuta `nvm install` y `nvm use` para usar la versión fijada en `.nvmrc`. Corepack usa la versión de pnpm fijada en `package.json`.

```sh
corepack enable pnpm
pnpm install --frozen-lockfile
pnpm run dev
```

Abre <http://localhost:4321> (o la URL que indique Astro) y comprueba que la página inicial muestre el encabezado «Monigotes».

## Comprobaciones

```sh
pnpm run check
pnpm run format:check
pnpm run lint
pnpm run build
pnpm run preview
```

`check` comprueba los tipos de Astro y TypeScript; `format:check` verifica el formato sin cambiar archivos; `lint` ejecuta ESLint. `build` genera el sitio estático en `dist/`, incluida la página `dist/index.html`. Detén el servidor de desarrollo antes de usar `preview` y abre la URL indicada para comprobar la página compilada.

Las rutas viven en `src/pages/` y los componentes React en `src/components/`. El componente de bienvenida se renderiza en el HTML estático sin hidratarse en el navegador.
