// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Velvet Café at Dusk: vanilla-coffee (room only, never skin)
750ml water; 18g medium-roast beans, cracked; 6g ground coffee; 1 vanilla pod (3g), split+scraped; 5ml vanilla extract; 4g cocoa nibs; 2 cracked cardamom pods; 6g orange zest, no pith; 8g brown sugar.
1) Dry-toast beans/nibs/cardamom, low, 90s—nutty, not smoking.
2) Add all but extract; heat 85–90°C, never boil. Lid ajar; simmer 45–60min, +100ml water/20min, keep >250ml.
3) Off heat: extract in, rest 5min. Beans=roast depth, ground=café lift, late vanilla=creamy not candy; zest lifts, cardamom warms, cocoa rounds bitterness.
Scent: espresso-orange top, vanilla-caramel heart, cocoa-wood base; fills 20–30m²/15min, lingers 2–3h. Ventilate; away from pets/children; never unattended/dry. Reuse solids once +500ml water, 2ml extract.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
