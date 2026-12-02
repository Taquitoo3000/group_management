# Familia SECI App

Pendientes, wishlists, cumpleaños e intercambio navideño. Vite + JS + Firebase.

## Características
1. Proyecto en https://console.firebase.google.com
2. Authentication > Sign-in method > **Google**.
3. Firestore Database NoSQL compatible con MongoDB.
4. Pestaña **Reglas** de Firestore: Contenido de `firestore.rules` y publica.
5. Configuración del proyecto > Tus apps > Web: copia los valores en `.env.<cliente>` (ver abajo).
6. En Firestore crea a mano tu primer admin:
   colección `allowed` > ID del documento = tu correo en minúsculas > campo `admin` (boolean) = true.
7. `npm install && npm run dev` (o `npm run dev:compa`)
8. Entra con Google. Como admin verás en Inicio el campo para permitir los correos del resto de la familia.

## Clientes (una app por grupo)
Cada grupo tiene **su propio proyecto Firebase** y su archivo `.env.<cliente>`:

| Cliente | Archivo | Alias en `.firebaserc` |
|---|---|---|
| Familia | `.env.fam` | `fam` → seci-fam |
| Compañera | `.env.compa` | `compa` |

Cada archivo tiene el nombre del grupo (`VITE_APP_NAME`, `VITE_APP_SHORT`) y la configuración de Firebase (`VITE_FB_*`).
Si falta un dato obligatorio, la compilación se detiene en lugar de conectarse al proyecto equivocado.

### Agregar un cliente nuevo
1. Que el cliente cree su proyecto en Firebase con su cuenta y te agregue como **Editor** (Configuración del proyecto > Usuarios y permisos).
2. En su proyecto: pasos 2 a 4 y 6 de arriba (Google, Firestore, reglas, primer admin con SU correo).
3. Registra una app web y copia su configuración en `.env.<cliente>` (usa `.env.compa` como plantilla).
4. Agrega el alias en `.firebaserc` (`"<cliente>": "<id-del-proyecto>"`) y los scripts `build:<cliente>` y `deploy:<cliente>` en `package.json`.

## Deploy
Un solo comando compila y despliega al proyecto correcto:

```
npm run deploy:fam
npm run deploy:compa
```

Antes de subir, `scripts/check-deploy.mjs` revisa que `dist/` esté compilado para el proyecto destino; si no coincide, cancela el deploy.
`npm run build` sin cliente se detiene a propósito.
