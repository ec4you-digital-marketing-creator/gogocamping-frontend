// Rental page: the browser talks to the website, the website passes it on to the Django backend.
// GET /api/rental/ (prices, calendar …), POST bookings/, GET bookings/<key>/, POST customers/, GET and POST id/<key>/
import { passOn } from "@/components/backend";

export const dynamic = "force-dynamic";

export async function GET(request, { params }) {
  const { path = [] } = await params;
  return passOn(request, ["rental", ...path.map(encodeURIComponent)].join("/"), "Booking is not reachable right now. Please try again, or call us.");
}

export const POST = GET;
