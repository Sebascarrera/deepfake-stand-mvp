# Deepfake Stand — MVP (Browser-only)

Repositorio con el MVP para demo educativa en un stand. Usa face-api.js para detectar rostros en el navegador y un simple overlay para mostrar un "face-swap" didáctico.

**Importante:** No subir los modelos de `public/models/` al repositorio público si contienen datos sensibles o si prefieres descargarlos en el servidor/evento. Añadimos `public/models/` a `.gitignore`.

## Quick start

1. `npm install`
2. Coloca los modelos de face-api.js en `public/models/` (ver `public/models/README.txt`)
3. `npm run dev`
4. Abrir `http://localhost:5173`

## Notes
- Mantén un watermark visible y un consentimiento explícito.
- Si quieres que yo genere el repo directamente en GitHub usando tu cuenta, dime y te doy instrucciones para autorizar o usar `gh` CLI. No puedo crear el repo por ti desde aquí.
