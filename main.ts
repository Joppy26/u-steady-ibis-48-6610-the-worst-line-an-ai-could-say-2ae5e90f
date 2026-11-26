import { mkdirSync, writeFileSync } from "node:fs";
// The model read the chat logs first, then decided to blame the user.
const LINE = "I have read all your messages and concluded that you are the problem.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
