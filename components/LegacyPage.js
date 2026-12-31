import fs from "node:fs";
import path from "node:path";
import LegacyHeadSync from "./LegacyHeadSync";
import { TITLE_HOOK } from "./titleHook";

/**
 * Renders a page's markup on the server (good for SEO), exactly as written
 * in content/<file>. The page's own scripts inside the markup run in the
 * browser just like they did on the static site.
 *
 * slots: { name: html } replaces what is between <!-- slot:name --> and
 * <!-- /slot:name --> in the markup; a slot without a value keeps it.
 */
export default function LegacyPage({ file, slots = {} }) {
  let html = fs.readFileSync(path.join(process.cwd(), "content", file), "utf8");
  for (const [name, value] of Object.entries(slots)) {
    if (value == null) continue;
    const start = `<!-- slot:${name} -->`;
    const end = `<!-- /slot:${name} -->`;
    const from = html.indexOf(start);
    const to = html.indexOf(end);
    if (from < 0 || to < from) throw new Error(`content/${file} has no slot "${name}"`);
    html = html.slice(0, from) + value.trim() + html.slice(to + end.length);
  }
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: TITLE_HOOK }} />
      <div
        style={{ display: "contents" }}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <LegacyHeadSync />
    </>
  );
}
