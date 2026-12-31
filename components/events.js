// Events, managed in the Django admin ("Events").
import { fromBackend } from "@/components/backend";

/** Read by public/events/events-data.js; null (backend away) lets it use its own two events. */
export async function eventsScript() {
  const data = await fromBackend("events");
  return data && `<script>window.GOGO_EVENTS = ${JSON.stringify(data.events).replace(/</g, "\\u003c")};</script>`;
}
