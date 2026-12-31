// Rental page content and prices, managed in the Django admin ("Rental").
// The markup is the same as in content/rental.html.
import { esc, fromBackend } from "@/components/backend";

const rental = () => fromBackend("rental");

// Read by public/rental/pricing.js, calendar.js and app.js; without it they use their own content
const dataScript = (data) => `<script>window.GOGO_RENTAL = ${JSON.stringify(data).replace(/</g, "\\u003c")};</script>`;

const thumb = (p, i) => {
  const caption = esc(p.alt);
  return `<button
            class="thumb-item ${i ? "" : "active "}relative aspect-[4/3] rounded-xl overflow-hidden border-2 ${i ? "border-gray-200 opacity-80 " : ""}hover:opacity-100 transition-all duration-150 focus:outline-none"
            data-index="${i}"
            title="${caption}"
            aria-label="Show photo: ${caption}"
          >
            <img src="${esc(p.thumb)}" alt="" class="w-full h-full object-cover" style="object-position:${esc(p.focus)}">
          </button>`;
};

/** Slots for content/rental.html. */
export async function rentalSlots() {
  const data = await rental();
  if (!data) return {};
  const { photos, payment } = data;
  const slots = { "rental-data": dataScript(data), "upi-id": esc(payment.upiId) };
  if (payment.qr) slots["upi-qr"] = `<img src="${esc(payment.qr)}" alt="GOGOCamping UPI QR code">`;
  if (photos.length) {
    const [first] = photos;
    slots["main-photo"] = `<img 
            id="mainGalleryImg" 
            src="${esc(first.src)}"
            alt="${esc(first.alt)}"
            style="object-position:${esc(first.focus)}"
            class="w-full h-full object-cover object-center transition-all duration-300 select-none cursor-zoom-in"
          >`;
    slots.thumbs = photos.map(thumb).join("\n          ");
  }
  return slots;
}

/** Slot for a page that only needs the prices (content/book.html). */
export async function priceSlots() {
  const data = await rental();
  return data ? { "rental-data": dataScript({ pricing: data.pricing }) } : {};
}

/** The price for one person, for example "2,900". */
export async function priceFrom() {
  const rate = (await rental())?.pricing.tiers[0]?.rate ?? 2900;
  return rate.toLocaleString("en-IN");
}
