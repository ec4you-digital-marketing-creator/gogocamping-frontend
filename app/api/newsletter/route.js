// Newsletter sign-ups become leads in the Django backend.
import { passOn } from "@/components/backend";

export async function POST(request) {
  return passOn(request, "newsletter", "The sign-up is not reachable right now.");
}
