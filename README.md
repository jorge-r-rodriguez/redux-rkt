# Shop App – React + Redux Toolkit (Vite + TypeScript)

Aplicación de compras con carrito (agregar, quitar, incrementar, decrementar), creada con Vite, React 18, Redux Toolkit y TypeScript. Sigue el flujo View → Action → Dispatch → Reducer → State → View.

## Requisitos
- Node.js 18+

## Comandos

```bash
npm install
npm run dev     
npm run build   
npm run preview 
```

## Estructura solicitada
- `src/assets/`
- `src/redux/`
  - `actions/` (re-export de acciones de slices)
  - `reducers/` (registro de reducers)
  - `slices/` (`cartSlice.ts`, `productsSlice.ts`)
  - `types/` (interfaces `Product`, `CartItem`)
- `src/store.ts` (configureStore)
- `src/App.tsx`, `src/App.css`, `src/index.css`, `src/main.tsx`
- `vite.config.ts`, `tsconfig*.json`

## Notas
- RTK genera acciones desde los slices; se mantiene `actions/` y `reducers/` para respetar la estructura de la imagen.
- Tipos fuertes para `Product` y `CartItem` en `src/redux/types/types.ts`.

Ejecuta `npm run dev` para ver la app.

## Persistencia de carrito (localStorage)
- Archivo: `src/redux/persist/storage.ts` con helpers `loadCart`, `saveCart` y `throttle`.
- `src/store.ts`:
  - Usa `preloadedState` para hidratar `cart.items` desde `localStorage` al iniciar.
  - Se suscribe al store y guarda solo `cart.items` con escritura limitada por `throttle`.
  - Clave usada en `localStorage`: `cart:v1`.

Cómo explicarlo en la daily:
- "Agregamos persistencia del carrito con localStorage. Al iniciar, el store se hidrata desde `cart:v1` y, en cada cambio del carrito, guardamos los items con un throttle de 500 ms para evitar escrituras excesivas." 
