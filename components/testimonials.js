// Home page testimonials ("Words carried home"), managed in the Django admin.
import { esc, fromBackend } from "@/components/backend";

const CIRCLE = { green: "bg-[#1E3B2B]", rust: "bg-[#C25B3A]", olive: "bg-[#7F7B1D]" };
const joined = (...parts) => parts.filter(Boolean).map(esc).join(" &middot; ");

// Same markup as the slides in content/home.html
function slide(t, index) {
  const avatar = t.photo
    ? `<img src="${esc(t.photo)}" alt="" class="w-14 h-14 rounded-full object-cover" />`
    : `<span class="w-14 h-14 rounded-full ${CIRCLE[t.color] || CIRCLE.green} text-[#F8F4EA] font-serif text-[22px] flex items-center justify-center">${esc([...t.name][0])}</span>`;
  return `            <figure class="gg-testi absolute inset-0 transition-opacity duration-700 ${index ? "opacity-0 pointer-events-none" : "opacity-100"}">
              <blockquote class="font-serif text-[28px] sm:text-[36px] leading-[1.2] tracking-[-0.015em] text-[#121512]">&ldquo;${esc(t.quote)}&rdquo;</blockquote>
              <figcaption class="flex items-center gap-[18px] mt-6">
                ${avatar}
                <span><span class="block text-[14px] font-bold text-[#151815]">${joined(t.name, t.place)}</span><span class="block text-[12px] text-[#6b6d64] mt-0.5">${joined(t.stay, t.visited)}</span></span>
              </figcaption>
            </figure>
`;
}

/** The slides as HTML, or null (the page then keeps the ones in content/home.html). */
export async function testimonialSlides() {
  const testimonials = (await fromBackend("testimonials"))?.testimonials;
  return testimonials?.length ? testimonials.map(slide).join("") : null;
}
