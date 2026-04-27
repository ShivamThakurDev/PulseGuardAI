import { FileBlob, PresentationFile } from "@oai/artifact-tool";
const fs = await import("node:fs/promises");

const input = "C:/Users/hp_/Desktop/SHIVAM_MSC_I_PulseGuardAI_Final_18_Slide_Academic_Deck.pptx";
const outDir = "C:/Users/hp_/Desktop/LinguaForgeApp/PulseGuardAI/deck_output/final_previews";
await fs.mkdir(outDir, { recursive: true });

const presentation = await PresentationFile.importPptx(await FileBlob.load(input));
const indexes = Array.from({ length: presentation.slides.count }, (_, i) => i);
for (const idx of indexes) {
  const png = await presentation.export({ slide: presentation.slides.getItem(idx), format: "png", scale: 1 });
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
console.log(`slides=${presentation.slides.count}`);
