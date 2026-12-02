// Se ejecuta antes de cada `firebase deploy` (predeploy en firebase.json).
// Detiene el deploy si dist/ se compiló para un proyecto Firebase distinto al destino,
// para no subirle por error la app de un cliente al otro.
import { readdirSync, readFileSync, existsSync } from "node:fs";

const target = process.env.GCLOUD_PROJECT;
const dir = "dist/assets";
const fail = msg => { console.error(`\n✗ Deploy cancelado: ${msg}\n`); process.exit(1); };

if (!target) fail("no se pudo saber a qué proyecto se va a desplegar.");
if (!existsSync(dir)) fail("no existe dist/. Compila primero (ej. npm run build:fam).");
const js = readdirSync(dir).filter(f => f.endsWith(".js")).map(f => readFileSync(`${dir}/${f}`, "utf8")).join("\n");
if (!js.includes(`"${target}"`)) {
  fail(`dist/ NO está compilado para "${target}". Usa el script del cliente correcto (npm run deploy:<cliente>).`);
}
console.log(`✓ dist/ corresponde a "${target}"`);
