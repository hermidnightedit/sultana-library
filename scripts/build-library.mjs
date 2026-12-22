// Builds library.json from the files in content/.
// Each folder in content/ is one collection (described by its _collection.json),
// and each .md file in it is one summary. Run: node scripts/build-library.mjs
import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const contentDir = join(root, "content");

function frontMatter(text) {
  const m = text.replace(/^\uFEFF/, "").match(/^---\s*\r?\n([\s\S]*?)\r?\n---\s*\r?\n?/);
  const meta = {};
  if (m) for (const line of m[1].split(/\r?\n/)) {
    const i = line.indexOf(":");
    if (i > 0) meta[line.slice(0, i).trim().toLowerCase()] = line.slice(i + 1).trim().replace(/^["']|["']$/g, "");
  }
  return { meta, body: m ? text.slice(m[0].length) : text };
}

const collections = [];
for (const folder of readdirSync(contentDir, { withFileTypes: true })) {
  if (!folder.isDirectory()) continue;
  const dir = join(contentDir, folder.name);
  const infoFile = join(dir, "_collection.json");
  const info = existsSync(infoFile) ? JSON.parse(readFileSync(infoFile, "utf8")) : { title: folder.name };
  const items = [];
  for (const f of readdirSync(dir)) {
    if (!f.endsWith(".md") || f.startsWith("_") || f.toLowerCase() === "readme.md") continue;
    const { meta, body } = frontMatter(readFileSync(join(dir, f), "utf8"));
    const firstLine = body.split(/\r?\n/).find(l => l.trim()) || "";
    items.push({
      id: f.replace(/\.md$/, ""),
      file: `content/${folder.name}/${f}`,
      title: meta.title || f.replace(/\.md$/, "").replace(/[-_]/g, " "),
      subtitle: meta.subtitle || "",
      number: meta.number ? Number(meta.number) : null,
      date: meta.date || "",
      teacher: meta.teacher || "",
      preview: firstLine.replace(/^[#>\-*\s]+/, "").slice(0, 140),
    });
  }
  const byNumber = (a, b) => (a.number ?? 1e9) - (b.number ?? 1e9) || a.id.localeCompare(b.id);
  const byDate = (a, b) => (b.date || "").localeCompare(a.date || "") || b.id.localeCompare(a.id);
  items.sort(info.sort === "date" ? byDate : byNumber);
  collections.push({ id: folder.name, ...info, items });
}
collections.sort((a, b) => (a.order ?? 99) - (b.order ?? 99));

const out = { updated: new Date().toISOString(), collections };
writeFileSync(join(root, "library.json"), JSON.stringify(out, null, 2) + "\n");
console.log(`library.json: ${collections.length} collections, ${collections.reduce((n, c) => n + c.items.length, 0)} summaries`);
