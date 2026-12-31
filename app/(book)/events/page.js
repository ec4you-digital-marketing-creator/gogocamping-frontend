import LegacyPage from "@/components/LegacyPage";
import SiteNav from "@/components/SiteNav";
import { eventsScript } from "@/components/events";
import "@/styles/pages/events.css";

export const metadata = {
  title: "Events & Activities - GOGOCamping",
  description: "Pick the events and activities you'd like to join at GOGOCamping – astronomy nights, biker weekends and more.",
};

export default async function Page() {
  const slots = { "events-data": await eventsScript() };
  return (
    <>
      <SiteNav variant="solid" />
      <LegacyPage file="events.html" slots={slots} />
    </>
  );
}
