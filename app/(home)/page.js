import LegacyPage from "@/components/LegacyPage";
import SiteNav from "@/components/SiteNav";
import { eventsScript } from "@/components/events";
import { priceFrom } from "@/components/rental";
import { testimonialSlides } from "@/components/testimonials";
import "@/styles/pages/home.css";

export const metadata = {
  title: "GOGO Camping — Jawadhu Hills | Where the Wi-Fi gets weak and the stories get good",
  description: "A small-footprint camp in the Jawadhu highlands (Eastern Ghats). Starry nights, campfires, kayaking, trekking, and astro-camping.",
};

export default async function Page() {
  const [testimonials, price, events] = await Promise.all([testimonialSlides(), priceFrom(), eventsScript()]);
  return (
    <>
      <SiteNav variant="overlay" current="home" />
      <LegacyPage file="home.html" slots={{ testimonials, price, "events-data": events }} />
    </>
  );
}
