import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// The houseplant's one-line review of its caretaker.
// Voice: the plant itself, rating the human like a product.
// The joke is the review format colliding with the evidence:
// enthusiasm gets five stars, execution gets one, and the
// watering record is a crime scene in which coffee appears twice.
class PlantReview {
  private readonly enthusiasmStars = 5;
  private readonly executionStars = 1;
  private readonly wateringsThisMonth = 2;
  private readonly wateredWith = "coffee";

  private rating(): string {
    return `Five stars for enthusiasm. One star for execution.`;
  }

  private countWord(): string {
    return this.wateringsThisMonth === 1 ? "once" : "twice";
  }

  private evidence(): string {
    return `I have been watered ${this.countWord()} this month and both times it was ${this.wateredWith}.`;
  }

  line(): string {
    return `${this.rating()} ${this.evidence()}`;
  }
}

async function main(): Promise<void> {
  const review = new PlantReview();
  const text = review.line();
  if (text.length < 1 || text.length > 199) {
    throw new Error(`entry must be 1-199 chars, got ${text.length}`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const outDir = "/output";
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, "entry.txt"), text, "utf8");
  console.log(text);
}

await main();
