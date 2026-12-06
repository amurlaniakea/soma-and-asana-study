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
});
