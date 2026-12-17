import { mkdirSync, writeFileSync } from "node:fs";
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
const entry = "Boss, my train broke down, the replacement bus got lost, and my phone died - I'm 10 minutes away, coffee's on me.";
writeFileSync(out + "/entry.txt", entry + "\n");
