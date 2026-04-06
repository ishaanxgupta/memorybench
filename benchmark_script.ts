import { rmSync } from "fs";
import { ConvoMemBenchmark } from "./src/benchmarks/convomem/index.ts";

async function main() {
  try {
    rmSync("./data/test-convomem", { recursive: true, force: true });
  } catch (e) {}

  const benchmark = new ConvoMemBenchmark();
  const start = performance.now();
  await benchmark.load({ dataPath: "./data/test-convomem" });
  const end = performance.now();

  console.log(`Time taken: ${(end - start).toFixed(2)} ms`);
}

main().catch(console.error);
