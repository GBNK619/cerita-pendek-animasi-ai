// Cerita Pendek Terbaik untuk Animasi AI: writes the fixed story
// to entry.txt, exactly as given.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "out");
const story =
  "Di sebuah rumah kecil di tepi sungai, Bara menyimpan suara dalam botol kaca. Tawa neneknya, derai hujan pertama, dan lagu nina bobo ibunya, semua ia tangkap saat suaranya masih hidup, lalu ia tutup rapat-rapat. Suatu malam, botol berisi tawa nenek retak. Bara panik. Ia berlari ke sungai, membuka tutupnya, dan tawa itu mengalir keluar seperti cahaya, menyebar ke seluruh gang. Tetangga membuka jendela. Seorang ibu tua menangis, karena tawa itu persis tawa ibunya yang telah lama tiada. Bara tersenyum. Ia sadar suara tidak bisa disimpan. Suara harus dilepas, supaya bisa pulang ke telinga yang merindukannya. Sejak malam itu, Bara tidak lagi menyimpan suara. Ia membagikannya.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), story, "utf8");

// Read-back validation: the file on disk must equal the story and stay
// inside the 1 to 1000 character gate.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== story) {
  throw new Error("entry.txt does not match the story");
}
if (written.length < 1 || written.length > 1000) {
  throw new Error(`entry.txt length ${written.length} is outside 1-1000 chars`);
}
console.log(`wrote entry.txt (${story.length} chars)`);
