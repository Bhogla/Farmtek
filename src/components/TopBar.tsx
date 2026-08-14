import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { Menu, X, ArrowUpRight, Search } from "lucide-react";
import { nav } from "../data/company";
import { cx } from "../lib/cx";

export function TopBar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const headerRef = useRef<HTMLElement>(null);

  // Publish the real header height as --nav-height so the hero's pull-up and
  // top padding always cancel out, at every breakpoint / device chrome.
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

  // Border + solid backdrop appear once the page moves.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation.
  useEffect(() => setOpen(false), [location.pathname]);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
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
          className="flex items-center gap-2.5"
          aria-label="Farmtek Solar — home"
        >
          <img
            src="/assets/logo/logo.svg"
            alt="Farmtek Solar"
            className="h-14 w-auto"
            width={107}
            height={56}
          />
        </Link>

        {/* Desktop nav — dot-separated links, light over the hero */}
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
          {/* Optional search — [PLACEHOLDER] wire to site search */}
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
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-ink hover:text-peach lg:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={cx(
          "overflow-hidden border-t border-[var(--hairline-strong)] bg-peach transition-[max-height,opacity] duration-300 lg:hidden",
          open ? "max-h-[80vh] opacity-100" : "max-h-0 border-t-0 opacity-0",
        )}
        style={{ transitionTimingFunction: "var(--ease-out-quint)" }}
      >
        <nav
          className="mx-auto flex max-w-[1200px] flex-col px-6 py-4"
          aria-label="Mobile"
        >
          {nav.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={({ isActive }) =>
                cx(
                  "flex items-center justify-between border-b border-[var(--hairline)] py-4 font-display text-2xl font-semibold transition-colors",
                  isActive ? "text-farmtek-red" : "text-ink",
                )
              }
            >
              {n.label}
              <ArrowUpRight size={22} className="text-ink-muted" aria-hidden />
            </NavLink>
          ))}
          <Link to="/contact" className="btn btn-primary mt-5 w-full">
            Get in touch
          </Link>
        </nav>
      </div>
    </header>
  );
}
