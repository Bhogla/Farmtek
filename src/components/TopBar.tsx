import { createContext, useContext, useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { Menu, X, ArrowUpRight, Search } from "lucide-react";
import { nav } from "../data/company";
import { cx } from "../lib/cx";

const MobileMenuCtx = createContext(false);
export const useMobileMenuOpen = () => useContext(MobileMenuCtx);

export function TopBar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const publish = () =>
      document.documentElement.style.setProperty(
        "--nav-height",
        `${el.offsetHeight}px`,
      );
    publish();
    const ro = new ResizeObserver(publish);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <MobileMenuCtx.Provider value={open}>
      <header
        ref={headerRef}
        className={cx(
          "sticky top-0 w-full transition-colors duration-300",
          "border-b",
          scrolled || open
            ? "border-[var(--hairline-strong)] bg-peach/85 backdrop-blur-md"
            : "border-transparent bg-transparent",
        )}
        style={{ zIndex: "var(--z-nav)" }}
      >
        <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between px-6">
          <Link
            to="/"
            className="flex items-center gap-2.5 outline-none focus-visible:ring-2 focus-visible:ring-farmtek-red focus-visible:ring-offset-2 focus-visible:ring-offset-peach"
            style={{ borderRadius: 8 }}
            aria-label="Farmtek Solar — home"
          >
            <img
              src="/assets/logo/logo.svg"
              alt="Farmtek Solar"
              className="h-[68px] w-auto"
              width={130}
              height={68}
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center lg:flex" aria-label="Primary">
            {nav.map((n, i) => (
              <span key={n.to} className="flex items-center">
                {i > 0 && (
                  <span
                    aria-hidden
                    className="mx-1 h-1 w-1 rounded-full bg-ink/25"
                  />
                )}
                <NavLink
                  to={n.to}
                  className={({ isActive }) =>
                    cx(
                      "px-3 py-2 font-display text-[0.95rem] font-medium transition-colors duration-200",
                      isActive
                        ? "text-farmtek-red"
                        : "text-ink hover:text-farmtek-red",
                    )
                  }
                >
                  {n.label}
                </NavLink>
              </span>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              aria-label="Search"
              className="hidden h-11 w-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-ink hover:text-peach lg:inline-flex"
            >
              <Search size={19} aria-hidden />
            </button>

            <Link
              to="/contact"
              className="btn btn-primary hidden px-5 py-2.5 text-[0.95rem] sm:inline-flex"
            >
              Get in touch
            </Link>

            {/* Mobile toggle */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-ink hover:text-peach focus-visible:ring-2 focus-visible:ring-farmtek-red lg:hidden"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu — full-screen overlay */}
        <div
          id="mobile-menu"
          className={cx(
            "fixed inset-x-0 bottom-0 overflow-y-auto bg-peach transition-[opacity,visibility] duration-300 lg:hidden",
            open
              ? "visible opacity-100"
              : "invisible opacity-0",
          )}
          style={{
            top: headerRef.current?.offsetHeight ?? 73,
            zIndex: "var(--z-menu)",
            height: `calc(100dvh - ${headerRef.current?.offsetHeight ?? 73}px)`,
          }}
        >
          <nav
            className="mx-auto flex h-full max-w-[1200px] flex-col px-6 py-4"
            aria-label="Mobile"
          >
            <div className="flex-1">
              {nav.map((n) => (
                <NavLink
                  key={n.to}
                  to={n.to}
                  className={({ isActive }) =>
                    cx(
                      "flex min-h-[48px] items-center justify-between border-b border-[var(--hairline)] py-4 font-display text-2xl font-semibold transition-colors",
                      isActive ? "text-farmtek-red" : "text-ink",
                    )
                  }
                >
                  {n.label}
                  <ArrowUpRight size={22} className="text-ink-muted" aria-hidden />
                </NavLink>
              ))}
            </div>
            <Link to="/contact" className="btn btn-primary mb-6 mt-5 w-full">
              Get in touch
            </Link>
          </nav>
        </div>
      </header>
    </MobileMenuCtx.Provider>
  );
}
