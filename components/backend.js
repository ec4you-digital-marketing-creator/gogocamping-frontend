// Content managed in the Django admin.
// GOGO_API_URL is the backend's address; on this computer it is the local Django server.
const DEV = process.env.NODE_ENV === "development";
const API = process.env.GOGO_API_URL || (DEV ? "http://127.0.0.1:8000" : "");

// On the live site, once it runs: when the backend is away for a moment, the visitor keeps getting the last good page
const KEEP_LAST_PAGE = !DEV && process.env.NEXT_PHASE !== "phase-production-build";

const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
/** Makes text safe to put in the page's HTML. */
export const esc = (value) => String(value ?? "").replace(/[&<>"]/g, (c) => ESCAPES[c]);

/** The backend's answer for /api/<path>/, or null when it is not set up, or not reachable while building (the page then keeps its own content). */
export async function fromBackend(path) {
  if (!API) return null;
  try {
    const res = await fetch(`${API.replace(/\/$/, "")}/api/${path}/`, {
      signal: AbortSignal.timeout(3000),
      // Live: an edit in the admin shows within about a minute. In development: on the next reload.
      ...(DEV ? { cache: "no-store" } : { next: { revalidate: 60 } }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (error) {
    if (KEEP_LAST_PAGE) throw error;
    console.warn(`Backend /api/${path}/ not reachable, showing the page's own content.`, error.message);
    return null;
  }
}

/** Sends a visitor's request on to /api/<path>/ and returns the answer; status 503 with the message `away` when the backend is not set up or not reachable. */
export async function passOn(request, path, away = "The notebook is not reachable right now.") {
  try {
    if (!API) throw new Error("GOGO_API_URL is not set");
    const res = await fetch(`${API.replace(/\/$/, "")}/api/${path}/`, {
      method: request.method,
      headers: { "Content-Type": "application/json" },
      body: request.method === "POST" ? await request.text() : undefined,
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });
    if (res.status >= 500) throw new Error(`HTTP ${res.status}`);
    return Response.json(await res.json().catch(() => ({})), { status: res.status });
  } catch (error) {
    console.warn(`Backend /api/${path.split("/")[0]}/ not reachable.`, error.message);
    return Response.json({ error: away }, { status: 503 });
  }
}
