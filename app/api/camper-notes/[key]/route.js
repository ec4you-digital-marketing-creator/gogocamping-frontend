// One note, for the camper who wrote it (only their browser has the key)
import { passOn } from "@/components/backend";

export const dynamic = "force-dynamic";

/** Read the note. */
export const GET = async (request, { params }) => passOn(request, `camper-notes/${encodeURIComponent((await params).key)}`);

/** Save changes to it. */
export const POST = GET;
