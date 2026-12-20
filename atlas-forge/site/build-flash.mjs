import { cp, readFile, writeFile, rm } from "node:fs/promises";
const env = process.env;
const launch = Number(env.LAUNCH_SOLD || 0) < 5;
function renderOffer(html) {
  return html
    .replaceAll("{{prix}}", launch ? "190" : "390")
    .replaceAll(
      "{{conditions}}",
      launch
        ? "190 € pour les 5 premiers devis signés, puis 390 €."
        : "Prix fixe, sans abonnement obligatoire.",
    )
    .replace(
      "{{paiement}}",
      launch
        ? "À 190 €, vous payez après validation finale, avant publication. Au tarif de 390 €, vous versez 195 € à la validation de la maquette et 195 € à la mise en ligne."
        : "Vous versez 195 € à la validation de la maquette et 195 € à la mise en ligne.",
    );
}

await rm("dist", { recursive: true, force: true });
await cp("flash", "dist", { recursive: true });
await writeFile(
  "dist/index.html",
  renderOffer(await readFile("flash/index.html", "utf8")),
);
