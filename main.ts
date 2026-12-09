// A corner case, in every sense, settled by doubt rather than detection.
import { mkdirSync, writeFileSync } from "node:fs";

const proof =
  "I failed the traffic-light captcha because one tiny corner sliver made me emotionally unsure what counts as a traffic light.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", proof + "\n", "utf8");
// A quiet pause before the kettle clicks.
