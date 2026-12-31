/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keep the same URLs as the original static site: folders end with "/"
  // (/blogs/, /rental/cms/).
  trailingSlash: true,

  // For the VPS (.github/workflows/deploy.yml): a folder that runs without npm install
  output: process.env.BUILD_STANDALONE ? "standalone" : undefined,

  // These pages are refreshed while the site runs (content from the backend), so they need their markup files there
  outputFileTracingIncludes: {
    "/": ["./content/home.html"],
    "/book": ["./content/book.html"],
    "/rental": ["./content/rental.html"],
    "/events": ["./content/events.html"],
    "/events/event": ["./content/events-event.html"],
    "/gallery": ["./content/gallery.html"],
    "/blogs": ["./content/blogs.html"],
    "/blogs/*": ["./content/blogs-*.html"],
  },

  async redirects() {
    return [
      // The old copy of the CMS page: the admin panels live in /rental/cms/
      { source: "/rental/cms.html", destination: "/rental/cms/", permanent: false },
      // Old ".html" addresses go to the clean ones, so shared links and bookmarks still open
      { source: "/blogs/:page(hills-before-the-world-wakes|jawadhu-hills|kullar-kugai|sky-with-no-off-switch|write).html", destination: "/blogs/:page/", permanent: true },
      { source: "/rental/cms/:page(activity|calendar|events|leads|team).html", destination: "/rental/cms/:page/", permanent: true },
      { source: "/rental/id-upload.html", destination: "/rental/id-upload/", permanent: true },
      { source: "/events/event.html", has: [{ type: "query", key: "e", value: "(?<slug>[\\w-]+)" }], destination: "/events/:slug/", permanent: true },
      { source: "/events/event.html", destination: "/events/", permanent: true },
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/:path*/index.html", destination: "/:path*/", permanent: true },
    ];
  },

  // Every event has its own address, /events/<slug>/, shown by the one event page.
  // Events are added in the browser (admin panel), so the page reads the name from the address.
  async rewrites() {
    return [{ source: "/events/:slug", destination: "/events/event" }];
  },
};

export default nextConfig;
