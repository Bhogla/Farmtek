import { Outlet } from "react-router";
import { TopBar } from "../components/TopBar";
import { Footer } from "../components/Footer";
import { FloatingActions } from "../components/FloatingActions";
import { ScrollToTop } from "../components/ScrollToTop";

/** Sitewide chrome: sticky nav, page outlet, footer, floating call/WhatsApp. */
export function RootLayout() {
  return (
    <>
      <ScrollToTop />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[var(--z-menu)] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:font-display focus:font-semibold focus:text-peach"
      >
        Skip to content
      </a>
      <TopBar />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
