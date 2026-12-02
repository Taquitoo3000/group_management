import { defineConfig, loadEnv } from "vite";

// Cada cliente tiene su archivo .env.<cliente> (ej. .env.fam, .env.compa).
// Se compila con: vite build --mode <cliente>
const REQUIRED = ["VITE_APP_NAME", "VITE_APP_SHORT", "VITE_FB_API_KEY", "VITE_FB_AUTH_DOMAIN", "VITE_FB_PROJECT_ID", "VITE_FB_APP_ID"];

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");
  const missing = REQUIRED.filter(k => !env[k]);
  if (mode === "production" || mode === "development" || missing.length) {
    throw new Error(
      `\n\nFalta elegir cliente o completar su configuración (modo: "${mode}").\n` +
      `Usa por ejemplo: npm run build:fam  o  npm run build:compa\n` +
      (missing.length ? `Variables vacías en .env.${mode}: ${missing.join(", ")}\n` : "")
    );
  }
  console.log(`\n→ Compilando para "${mode}" (Firebase: ${env.VITE_FB_PROJECT_ID})\n`);
  return {};
});
