import LegacyPage from "@/components/LegacyPage";
import SiteNav from "@/components/SiteNav";
import { eventsScript } from "@/components/events";
import "@/styles/pages/events-event.css";

export const metadata = {
  title: "Event - GOGOCamping",
  description: "GOGOCamping event – dates, price and booking.",
};

export default async function Page() {
  const slots = { "events-data": await eventsScript() };
  return (
    <>
      <SiteNav variant="solid" />
      <LegacyPage file="events-event.html" slots={slots} />
    </>
  );
}
