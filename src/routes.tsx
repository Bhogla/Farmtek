import { createBrowserRouter } from "react-router";
import { RootLayout } from "./layouts/RootLayout";
import { Home } from "./pages/Home";

/**
 * Flat under RootLayout: the nav + footer are sitewide.
 * Home is eager (entry point, owns LCP); other pages are lazy-chunked.
 *
 * NOTE for Claude Code: the page components referenced below need to be
 * created under src/pages/. See CLAUDE.md for the per-page content mapping.
 */
export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", lazy: async () => ({ Component: (await import("./pages/About")).About }) },
      { path: "products", lazy: async () => ({ Component: (await import("./pages/Products")).Products }) },
      { path: "products/:slug", lazy: async () => ({ Component: (await import("./pages/ProductDetail")).ProductDetail }) },
      { path: "projects", lazy: async () => ({ Component: (await import("./pages/Projects")).Projects }) },
      { path: "manufacturing", lazy: async () => ({ Component: (await import("./pages/Manufacturing")).Manufacturing }) },
      { path: "contact", lazy: async () => ({ Component: (await import("./pages/Contact")).Contact }) },
      { path: "*", lazy: async () => ({ Component: (await import("./pages/NotFound")).NotFound }) },
    ],
  },
]);
