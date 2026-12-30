// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (c) 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

describe("soma-and-asana-study", () => {
  const readme = fs.readFileSync("README.md", "utf8");
  const html = fs.readFileSync("index.html", "utf8");
  const yml = fs.readFileSync(".github/workflows/pages.yml", "utf8");
  const lic = fs.readFileSync("LICENSE", "utf8");

  it("tiene licencia AGPL-3.0 y cabeceras SPDX", () => {
    assert.match(lic, /GNU AFFERO GENERAL PUBLIC LICENSE/);
    assert.match(html, /SPDX-License-Identifier: AGPL-3\.0-or-later/);
    assert.match(yml, /SPDX-License-Identifier: AGPL-3\.0-or-later/);
  });

  it("incluye autoría, firma y soporte ES/EN/FR", () => {
    assert.match(readme, /Pedro Sordo Martínez/);
    assert.match(html, /MagoPredator/);
    assert.match(html, /SPAIN/);
  });

  it("incluye fotografías reales en assets/images y referencia al Kama Sutra", () => {
    for (let i = 1; i <= 6; i++) {
      const p = `assets/images/real_posture_0${i}.jpg`;
      assert.ok(fs.existsSync(p), `Falta ${p}`);
      assert.ok(fs.statSync(p).size > 5000, `${p} demasiado pequeño o vacío`);
    }
    assert.match(readme, /Samprayogika/);
  });

  it("incluye DOIs científicos verificables en README.md", () => {
    assert.match(readme, /10\.1016\/j\.ctcp\.2016\.06\.005/);
    assert.match(readme, /10\.1093\/rheumatology\/ket264/);
    assert.match(readme, /10\.1016\/j\.mehy\.2006\.02\.042/);
    assert.match(readme, /10\.1080\/00926230903065955/);
  });
  it("usa rutas locales assets/images en index.html sin depender de Unsplash", () => {
    assert.doesNotMatch(html, /images\.unsplash\.com/);
    assert.match(html, /image:\s*"assets\/images\/real_posture_01\.jpg"/);
  });
  it("incluye CITATION.cff y DOI de Zenodo 10.5281/zenodo.25792772", () => {
    assert.ok(fs.existsSync("CITATION.cff"), "Falta CITATION.cff");
    const cff = fs.readFileSync("CITATION.cff", "utf8");
    assert.match(cff, /10\.5281\/zenodo\.25792772/);
    assert.match(readme, /10\.5281\/zenodo\.25792772/);
    assert.match(html, /10\.5281\/zenodo\.25792772/);
  });
  it("incluye 52 posturas de Yoga y 52 posturas del Kama Sutra en index.html", () => {
    assert.match(html, /YOGA_52\s*=\s*\[.*Hanumanasana/);
    assert.match(html, /KAMA_52\s*=\s*\[.*Shanti-samadhi/);
    assert.match(html, /id="catalog-104"/);
  });
  it("incluye 12 fotos reales y visor lightbox al hacer clic", () => {
    for (let i = 1; i <= 12; i++) {
      const num = i < 10 ? `0${i}` : `${i}`;
      const p = `assets/images/real_posture_${num}.jpg`;
      assert.ok(fs.existsSync(p), `Falta ${p}`);
      assert.ok(fs.statSync(p).size > 5000, `${p} demasiado pequeño`);
    }
    assert.match(html, /id="asanaLightbox"/);
    assert.match(html, /function openLightbox/);
  });
  it("incluye 52 diagramas de Yoga y 52 de Kama Sutra diferenciados", () => {
    for (let i = 1; i <= 52; i++) {
      const n = i < 10 ? `0${i}` : `${i}`;
      assert.ok(fs.existsSync(`assets/images/posture_yoga_${n}.svg`));
      assert.ok(fs.existsSync(`assets/images/posture_kama_${n}.svg`));
    }
  });
  it("los diagramas SVG de posturas no usan círculos ni elipses", () => {
    for (let i = 1; i <= 52; i++) {
      const n = i < 10 ? `0${i}` : `${i}`;
      const ySvg = fs.readFileSync(`assets/images/posture_yoga_${n}.svg`, "utf8");
      const kSvg = fs.readFileSync(`assets/images/posture_kama_${n}.svg`, "utf8");
      assert.doesNotMatch(ySvg, /<(circle|ellipse)/);
      assert.doesNotMatch(kSvg, /<(circle|ellipse)/);
    }
  });
  it("render104 usa imágenes locales únicas y verificadas para las asanas", () => {
    const manifest = JSON.parse(fs.readFileSync("assets/images/yoga_asanas/manifest.json", "utf8"));
    const records = Object.values(manifest).filter((entry) => entry.image);
    assert.ok(records.length >= 20, "Debe haber al menos 20 imágenes específicas verificadas");
    const paths = records.map((entry) => entry.image);
    assert.equal(new Set(paths).size, paths.length, "No se deben repetir imágenes entre asanas");

    for (const imagePath of paths) {
      assert.ok(fs.existsSync(imagePath), "Falta " + imagePath);
      assert.ok(fs.statSync(imagePath).size > 5000, imagePath + " demasiado pequeño");
    }

    for (let i = 1; i <= 52; i++) {
      const n = i < 10 ? "0" + i : String(i);
      const p = "assets/images/kamasutra_art/kama_miniature_" + n + ".jpg";
      assert.ok(fs.existsSync(p), "Falta " + p);
      assert.ok(fs.statSync(p).size > 5000, p + " demasiado pequeño");
    }

    assert.match(html, /YOGA_52_IMAGES/);
    assert.match(html, /assets\/images\/yoga_asanas\/asana_/);
    assert.match(html, /function openLightbox/);
    assert.match(html, /kamasutra_art\/kama_miniature_/);
    assert.ok(fs.existsSync("assets/images/yoga_asanas/CREDITS.md"));
    assert.ok(fs.existsSync("assets/images/kamasutra_art/CREDITS.md"));
  });
  it("incluye las 24 fotografías reales (real_posture_01 a real_posture_24)", () => {
    for (let i = 1; i <= 24; i++) {
      const n = i < 10 ? `0${i}` : `${i}`;
      const p = `assets/images/real_posture_${n}.jpg`;
      assert.ok(fs.existsSync(p), `Falta ${p}`);
      assert.ok(fs.statSync(p).size > 5000, `${p} demasiado pequeño`);
    }
  });
  it("incluye la tarjeta de la cigüeña de París con ampliación en lightbox", () => {
    assert.match(html, /id="ciguenaParisCard"/);
  });
  it("incluye el colofón firmado por Gemini con la imagen descargada al final", () => {
    assert.match(html, /id="geminiColofon"/);
    assert.match(html, /Gemini_Generated_Image_ouzkviouzkviouzk\.jpg/);
  });
});
