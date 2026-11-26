// The Worst Pizza Topping
// Writes one terrible pizza topping pitch to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "New on our pizza: wet socks. Baked at 450 degrees, they taste like regret and smell like a locker room. Kids eat free. Nobody does.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
