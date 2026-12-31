// Blogs page and its articles, managed in the Django admin.
// The markup is the same as in content/blogs.html and the articles in content/blogs-<slug>.html.
import { esc, fromBackend } from "@/components/backend";

/** Everything for the blogs from the backend, or null. */
export const blogData = () => fromBackend("blogs");

const icon = (name, size = "w-3.5 h-3.5") => `<i data-lucide="${name}" class="${size}"></i>`;
const joined = (...parts) => parts.filter(Boolean).map(esc).join(" · ");
const lines = (text) => text.split(/\r?\n/).map((line) => esc(line.trim())).filter(Boolean).join("<br>");
const wideSlash = (text) => esc(text).replaceAll(" / ", " &nbsp;/&nbsp; ");
const url = (post) => `/blogs/${esc(post.slug)}/`;

/* ---------- Blogs page ---------- */

const featured = (p) => `<section id="jawadhu-hills" class="max-w-[1076px] mx-auto px-6 pt-14 pb-20 scroll-mt-6">
      <div class="flex items-end justify-between gap-4">
        <p class="fn-label text-[#3b4a3c]">A note worth starting with</p>
        <p class="fn-hand text-[24px] text-[var(--fn-rust)]">fresh air, fresh page.</p>
      </div>
      <div class="grid grid-cols-1 lg:grid-cols-[590px_1fr] gap-10 lg:gap-11 mt-4 lg:items-stretch">
        <!-- on desktop the photo is as tall as the text beside it -->
        <figure class="flex flex-col relative lg:mb-8">
          <div class="relative lg:flex-1 lg:min-h-[380px]">
            <img src="${esc(p.image)}" alt="${esc(p.image_alt)}" class="w-full h-[360px] sm:h-[480px] lg:absolute lg:inset-0 lg:h-full object-cover">
            ${p.photo_tag ? `<span class="fn-tag absolute top-6 left-6 -rotate-2">${esc(p.photo_tag)}</span>` : ""}
            <div class="fn-polaroid absolute -bottom-6 right-3 sm:right-4 w-[160px] sm:w-[182px] rotate-[4deg]">
              <span class="fn-tape w-[100px] -top-2 left-8 rotate-1"></span>
              <img src="/assests/fieldnotes/fern-polaroid.jpg" alt="A fern catching the morning light" class="w-full h-[120px] sm:h-[132px] object-cover">
              <span class="fn-hand absolute left-3 bottom-1.5 text-[18px] text-[#3f453c]">still waking up</span>
            </div>
          </div>
          <figcaption class="flex justify-between gap-4 mt-12 lg:absolute lg:top-full lg:inset-x-0 fn-mono text-[11px] uppercase text-[#6c7268]">
            <span>${esc(p.photo_caption)}</span>
            <span class="hidden sm:inline">From the GOGO camera roll</span>
          </figcaption>
        </figure>
        <div class="lg:py-6">
          <p class="fn-label text-[#3b4a3c]">${wideSlash(p.label)}</p>
          <h2 class="fn-display text-[36px] sm:text-[44px] leading-[1.05] mt-5">${esc(p.title)}</h2>
          <p class="text-[15px] leading-[22px] text-[var(--fn-body)] mt-6 max-w-[390px]">${esc(p.summary)}</p>
          <p class="fn-mono text-[11px] uppercase text-[#6c7268] mt-7">${joined(p.date, p.time, `${p.read_minutes} min read`)}</p>
          <a href="${url(p)}" class="fn-link mt-5">${esc(p.link_text || "Read the story")} ${icon("arrow-up-right")}</a>
          <div class="flex items-center gap-3 mt-9">
            <svg width="70" height="26" viewBox="0 0 70 26" fill="none" stroke="#8A5242" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M66 18 C52 2 22 2 6 16" /><path d="M6 16 L12 6 M6 16 L16 18" /></svg>
            <span class="fn-hand text-[25px] text-[var(--fn-rust)] -rotate-2">best read slowly</span>
          </div>
        </div>
      </div>
    </section>`;

const place = (p) => `
          <a href="${url(p)}" class="fn-place group block bg-[#FBF8F0] p-4 shadow-[0_10px_24px_-14px_rgba(0,0,0,.35)]">
            <div class="fn-card-img"><img src="${esc(p.image)}" alt="${esc(p.image_alt)}" class="w-full h-[240px] object-cover"></div>
            <p class="fn-label text-[#3b4a3c] mt-5">${esc(p.label)}</p>
            <h3 class="fn-display text-[27px] leading-tight mt-2">${esc(p.title)}</h3>
            <p class="text-[14.5px] leading-[22px] text-[var(--fn-body)] mt-2">${esc(p.summary)}</p>
            <div class="flex items-center justify-between mt-4">
              <span class="fn-link">${esc(p.link_text || "Read the story")} ${icon("arrow-up-right")}</span>
              <span class="fn-mono text-[11px] uppercase text-[#6c7268]">${p.read_minutes} min read</span>
            </div>
          </a>`;

const places = (posts) => `<section id="places" class="max-w-[1076px] mx-auto px-6 pb-20 scroll-mt-6">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6 border-b border-[#cfc9ba]">
        <h2 class="fn-display text-[30px] sm:text-[34px] leading-none">Places worth the drive</h2>
        <p class="fn-hand text-[24px] text-[var(--fn-rust)]">read before you ride up.</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 pt-9">${posts.map(place).join("")}
      </div>
    </section>`;

// The filter buttons; a note with another label is shown under "All notes" only
const TABS = { "under the stars": "stars", "good to know": "know" };

const note = (p) => `
          <article class="fn-note" data-cat="${TABS[p.label.trim().toLowerCase()] || "other"}">
            <div class="fn-card-img relative">
              <img src="${esc(p.image)}" alt="${esc(p.image_alt)}" class="w-full h-[268px] md:h-[380px] object-cover">
              ${p.photo_note ? `<span class="fn-hand absolute top-6 right-7 text-[25px] leading-[30px] text-white -rotate-6">${lines(p.photo_note)}</span>` : ""}
            </div>
            <p class="fn-label text-[#3b4a3c] mt-5">${joined(p.label, p.date)}</p>
            <h3 class="fn-display text-[25px] leading-tight mt-3">${esc(p.title)}</h3>
            <p class="text-[14.5px] leading-[22px] text-[var(--fn-body)] mt-3">${esc(p.summary)}</p>
            <div class="flex items-center justify-between mt-5">
              <a href="${url(p)}" class="fn-link">${esc(p.link_text || "Read the note")} ${icon("arrow-up-right")}</a>
              <span class="fn-mono text-[11px] text-[#6c7268]">${p.time ? `${esc(p.time)} / ` : ""}${p.read_minutes} MIN</span>
            </div>
          </article>
`;

const packingCard = (c) => `
          <article class="fn-note" data-cat="know">
            <div class="bg-[#E9E2D0] px-6 pt-7 pb-6 rotate-[1.5deg] shadow-[0_10px_24px_-14px_rgba(0,0,0,.35)] md:mt-1">
              <div class="flex justify-between fn-label text-[#3b4a3c]"><span>Good to know</span><span class="text-[#6c7268]">P. 06</span></div>
              <h3 class="fn-display text-[24px] leading-[1.1] mt-4">${esc(c.title)}</h3>
              <ul id="fnChecklist" class="mt-5 text-[14px] text-[#2f352d]">${c.items
                .map((item, i) => `
                <li class="flex items-center gap-3 py-3 border-b border-[#cbc4b0] cursor-pointer select-none"><span class="fn-check${i < 2 ? " is-on" : ""}">${i < 2 ? "✓" : ""}</span>${esc(item)}</li>`)
                .join("")}
              </ul>
              <p class="fn-hand text-[22px] text-[#7b7a5d] mt-4">${esc(c.handwriting)}</p>
              <a href="/#field-guide" class="fn-link mt-2">The full camp checklist ${icon("arrow-up-right")}</a>
            </div>
            <p class="fn-mono text-[11px] uppercase text-[#6c7268] mt-6">${esc(c.date)} / ${c.read_minutes} min read</p>
          </article>
`;

/** Slots for content/blogs.html. A section without articles is left out. */
export function blogsSlots(data) {
  if (!data?.posts?.length) return {};
  const inSection = (name) => data.posts.filter((p) => p.section === name);
  const top = inSection("featured")[0];
  const placePosts = inSection("place");
  const slots = { featured: top ? featured(top) : "", places: placePosts.length ? places(placePosts) : "" };
  if (data.packing) {
    const notes = inSection("note");
    const count = notes.length + 1; // the card is counted too
    slots.notes = `<div class="fn-notes">${notes.map(note).join("")}
          </div>
${packingCard(data.packing)}`;
    slots["note-count"] = `${String(count).padStart(2, "0")} note${count === 1 ? "" : "s"}`;
  }
  return slots;
}

/* ---------- Article page ---------- */

/** The article text: empty line = new paragraph, "## " heading, "- " list item, "> " handwriting. */
function articleBody(text) {
  const html = [];
  let paragraph = [];
  let list = [];
  const flush = () => {
    if (paragraph.length) html.push(`<p>${paragraph.join("<br>")}</p>`);
    if (list.length) html.push(`<ul class="list-disc pl-5 space-y-1.5">${list.map((item) => `\n          <li>${item}</li>`).join("")}\n        </ul>`);
    paragraph = [];
    list = [];
  };
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    const [, mark, rest] = line.match(/^(##|-|>)\s+(.+)$/) || [];
    if (mark === "-") {
      if (paragraph.length) flush();
      list.push(esc(rest));
    } else if (mark) {
      flush();
      html.push(mark === "##" ? `<h2 class="fn-display text-[28px] leading-tight pt-4">${esc(rest)}</h2>` : `<p class="fn-hand text-[30px] leading-[34px] text-[var(--fn-rust)] -rotate-1 pt-2">${esc(rest)}</p>`);
    } else if (line) {
      if (list.length) flush();
      paragraph.push(esc(line));
    } else flush();
  }
  flush();
  return html.map((block) => `\n        ${block}`).join("");
}

const pressCard = (press) => `
      <!-- Featured news article -->
      <a href="${esc(press.url)}" target="_blank" rel="noopener" class="group mt-10 flex flex-col sm:flex-row sm:items-center gap-5 p-5 sm:p-6 bg-[#FBF8F0] border border-[#d8d0bc] shadow-[0_12px_28px_-18px_rgba(0,0,0,.4)] hover:shadow-[0_16px_34px_-16px_rgba(0,0,0,.45)] transition max-w-[680px]">
        <span class="w-14 h-14 shrink-0 rounded-full bg-[var(--fn-forest)] text-[#F6F2E8] flex items-center justify-center">${icon("newspaper", "w-6 h-6")}</span>
        <span class="flex-1 min-w-0">
          <span class="block fn-label text-[var(--fn-rust)]">${esc(press.source)}</span>
          <span class="block fn-display text-[24px] leading-tight mt-1.5">${esc(press.title)}</span>
          <span class="block text-[14px] text-[var(--fn-body)] mt-1">${esc(press.text)}</span>
        </span>
        <span class="inline-flex items-center gap-2 h-[44px] px-5 rounded-full bg-[var(--fn-forest)] group-hover:bg-[#1c3024] text-white text-[13px] font-bold uppercase tracking-wide shrink-0 self-start sm:self-center">Read article ${icon("arrow-up-right", "w-4 h-4")}</span>
      </a>
`;

/** The article as HTML, for the slot in content/blogs-article.html. */
export function articleHtml(p, posts) {
  const others = posts.filter((other) => other !== p);
  const next = others.find((other) => other.slug === p.next) || posts[posts.indexOf(p) + 1] || others[0];
  // The big note has its tag on the card, the places have theirs in the article
  const tag = p.section === "place" && p.photo_tag;
  const image = `<img src="${esc(p.image)}" alt="${esc(p.image_alt)}" class="w-full h-[300px] sm:h-[460px] object-cover">`;
  return `<article class="max-w-[860px] mx-auto px-6 pt-8 pb-20">
      <a href="/blogs/" class="fn-link">${icon("arrow-left")} All field notes</a>
      <p class="fn-label text-[#3b4a3c] mt-8">${p.section === "note" ? joined(p.label, p.date) : wideSlash(p.label)}</p>
      <h1 class="fn-display text-[36px] sm:text-[50px] leading-[1.06] mt-4">${esc(p.title)}</h1>
      <p class="text-[17px] leading-[27px] text-[var(--fn-body)] mt-5 max-w-[640px]">${esc(p.summary)}</p>
      <figure class="mt-10">
        ${tag ? `<div class="relative">
          ${image}
          <span class="fn-tag absolute top-5 left-5 -rotate-2">${esc(tag)}</span>
        </div>` : image}
      </figure>
      <div class="mt-10 space-y-5 text-[16px] leading-[27px] text-[#2f352d] max-w-[680px]">${articleBody(p.body)}
      </div>
${p.press ? pressCard(p.press) : ""}
      <div class="mt-14 pt-6 border-t border-[#cfc9ba] flex flex-wrap items-center justify-between gap-4">
        ${next ? `<a href="${url(next)}" class="fn-link">Next note: ${esc(next.short_title)} ${icon("arrow-right")}</a>` : ""}
        <a href="/book/" class="inline-flex items-center gap-3 h-[48px] px-6 rounded-full bg-[var(--fn-forest)] text-white text-[13px] font-bold uppercase tracking-wide">Plan your camp ${icon("arrow-up-right", "w-4 h-4")}</a>
      </div>
    </article>`;
}
