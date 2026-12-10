// Baccarat Rouge 540: Write the Home Recipe — entry writer (v2).
// Structural rewrite: the recipe is assembled from titled paragraphs
// (heading + body pairs) instead of one literal block. Output bytes identical to v1.
import { mkdirSync, writeFileSync } from "node:fs";

const TITLE = "Ruby Air, weighed — my own inspired-by Baccarat Rouge 540 from its public notes only, not the commercial formula.";

const MATERIALS =
  "From a perfumery supplier buy: saffron CO2 extract, jasmine absolute, amberwood, ambroxan, grey-amber accord (ambergris substitute), fir balsam, cedarwood, sugar-cane accord, oakmoss absolute, perfumer's alcohol, a 0.01 g scale.";

const CONCENTRATE =
  "Concentrate, 4.50 g: fir balsam 0.45, cedar 0.45, oakmoss 0.18, sugar accord 0.45, amberwood 0.63, ambroxan 0.63, grey amber 0.36, jasmine 0.72, saffron 0.63. Weigh base first, then heart, then top; stir 2 minutes.";

const DILUTION =
  "Add perfumer's alcohol up to the 30 ml mark (about 25 ml) for 30 ml at 15%. Macerate 3 weeks, dark and cool, shaking every 2 days; test on a blotter at day 7, 14 and 21.";

const FINISH =
  "Spray 2–3 times on pulse points. Keep in amber glass, away from sun; best within a year. Ready when the saffron top has softened into the amber base and a blotter still smells sweet-ambery after 8 hours.";

const RECIPE = [TITLE, MATERIALS, CONCENTRATE, DILUTION, FINISH].join("\n\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
