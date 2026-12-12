import home from "./public/index.html";
import logo from "./public/trails-logo.svg";

export default {
  fetch(request) {
    const path = new URL(request.url).pathname;
    if (path !== "/" && path !== "/trails-logo.svg") {
      return new Response(null, { status: 404 });
    }
    if (!["GET", "HEAD"].includes(request.method)) {
      return new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } });
    }
    const html = path === "/";
    return new Response(request.method === "HEAD" ? null : html ? home : logo, {
      headers: {
        "Content-Type": html ? "text/html; charset=utf-8" : "image/svg+xml",
        "Cache-Control": "no-cache",
      },
    });
  },
};

// Preserve the previous deployment's Durable Object namespace without a binding.
export class DailyRequestBudget {
  fetch() {
    return new Response(null, { status: 410 });
  }
}
