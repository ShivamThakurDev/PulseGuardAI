import { FileBlob, PresentationFile } from "@oai/artifact-tool";

const input = "C:/Users/hp_/Desktop/LinguaForgeApp/PulseGuardAI/deck_output/SHIVAM_MSC_I_PulseGuardAI_Complete_Checklist_Deck.pptx";
const outDir = "C:/Users/hp_/Desktop/LinguaForgeApp/PulseGuardAI/deck_output/previews";
const fs = await import("node:fs/promises");
await fs.mkdir(outDir, { recursive: true });

const pptx = await FileBlob.load(input);
const presentation = await PresentationFile.importPptx(pptx);
const indexes = [0, 6, 12, 17];
for (const idx of indexes) {
  const slide = presentation.slides.getItem(idx);
  const png = await presentation.export({ slide, format: "png", scale: 1 });
  const file = `${outDir}/slide_${String(idx + 1).padStart(2, "0")}.png`;
  if (png instanceof Uint8Array) {
    await fs.writeFile(file, png);
  } else if (png?.arrayBuffer) {
    await fs.writeFile(file, Buffer.from(await png.arrayBuffer()));
  } else if (png?.buffer) {
    await fs.writeFile(file, Buffer.from(png.buffer));
  } else {
    throw new Error(`Unknown PNG export type: ${typeof png}`);
  }
}
console.log(`rendered ${indexes.length} previews`);
