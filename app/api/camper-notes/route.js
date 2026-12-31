// Campers' notes: the browser talks to the website, the website passes it on to the Django backend
import { passOn } from "@/components/backend";

export const dynamic = "force-dynamic";

/** The notes shown on the Blogs page. */
export const GET = (request) => passOn(request, "camper-notes");

/** A new note. */
export const POST = GET;
