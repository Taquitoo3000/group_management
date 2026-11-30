// Sorteo de amigo secreto en un solo círculo: A→B→C→…→A.
// Así todos regalan y todos reciben exactamente una vez, nadie se saca a sí mismo
// y nunca hay callejones sin salida. Las parejas no se pueden tocar entre sí.
//
// ids: uids de los participantes
// partnerOf: uid → uid de su pareja (o undefined)
// Devuelve { giverUid: receiverUid } o null si no hay forma de cumplir las reglas.
export function sortear(ids, partnerOf, intentos = 5000) {
  const n = ids.length;
  if (n < 2) return null;
  const choca = (a, b) => partnerOf(a) === b || partnerOf(b) === a;
  for (let t = 0; t < intentos; t++) {
    // Fisher–Yates: orden al azar; cada quien le regala al siguiente
    const a = [...ids];
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    if (a.every((g, i) => !choca(g, a[(i + 1) % n]))) {
      return Object.fromEntries(a.map((g, i) => [g, a[(i + 1) % n]]));
    }
  }
  return null;
}
