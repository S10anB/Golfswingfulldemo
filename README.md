# Golf Swing – Full Demo (Next.js + React Three Fiber)
Klar-til-deploy prototype: 3D golfspiller med full sving, slider og klikkbare tooltips.

## Modell
Legg en realistisk GLB/GLTF med sving-animasjon på `public/models/golfer.glb`.
Hvis filen mangler, får du en enkel fallback-figur (så demoen virker uansett).

## Utvikling
npm install
npm run dev

## Deploy (Vercel)
Push til GitHub → Importer repo i Vercel.
Basic Auth via Edge Middleware:
- user
- Jule3fest

## Redigerbare tooltips
- `components/Scene.tsx` (tipsByPhase)
- `pages/index.tsx` (tipTexts)
