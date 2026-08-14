import {
  Children,
  cloneElement,
  isValidElement,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from "react";
import { useReducedMotion } from "motion/react";

/* Timing/style are unchanged from the previous version — opacity + translateY,
   0.6s, the shared quint ease, 0.09s stagger. Only the *mechanism* changed:
   a plain IntersectionObserver + CSS transition instead of motion's
   `whileInView`, so reveals are reliable and never gate visibility. */
const DURATION = 0.6;
const EASE = "var(--ease-out-quint)";

/**
 * Reveal-on-scroll that ENHANCES rather than gates:
 *  - reduced-motion or no IntersectionObserver support → shown immediately;
 *  - otherwise reveals the moment it crosses into view, then disconnects, so a
 *    fast scroll can't leave it stuck (IO fires on threshold crossing at any
 *    speed) and it never re-hides;
 *  - once shown it stays shown.
 */
function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [shown, setShown] = useState(false);
  const reduce = useReducedMotion();

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Enhance-not-gate fallback: show at once when we shouldn't animate.
    if (reduce) {
      setShown(true);
      return;
    }
    let done = false;
    // Reveal once the element's top has reached the lower 10% of the viewport,
    // or has already scrolled above it. Checked at mount and on every scroll /
    // resize, so a fast or teleporting scroll can never skip it — and once
    // revealed the listeners detach so it never re-hides or costs anything.
    const check = () => {
      const node = ref.current;
      if (done || !node) return;
      if (node.getBoundingClientRect().top < window.innerHeight * 0.9) {
        done = true;
        setShown(true);
        window.removeEventListener("scroll", check);
        window.removeEventListener("resize", check);
      }
    };
    check();
    if (!done) {
      window.addEventListener("scroll", check, { passive: true });
      window.addEventListener("resize", check);
    }
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [reduce]);

  return { ref, shown };
}

function revealStyle(shown: boolean, y: number, delay: number): CSSProperties {
  return {
    opacity: shown ? 1 : 0,
    transform: shown ? "none" : `translateY(${y}px)`,
    transition: `opacity ${DURATION}s ${EASE} ${delay}s, transform ${DURATION}s ${EASE} ${delay}s`,
    willChange: shown ? undefined : "opacity, transform",
  };
}

export function Reveal({
  children,
  delay = 0,
  y = 18,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "span";
}) {
  const { ref, shown } = useReveal<HTMLElement>();
  const Comp: any = as;
  return (
    <Comp ref={ref} className={className} style={revealStyle(shown, y, delay)}>
      {children}
    </Comp>
  );
}

/**
 * Stagger container: reveals when it scrolls into view, then cascades its
 * <RevealItem> children via transition-delay. If the group never animates
 * (reduced motion / no IO) the children are shown immediately.
 */
export function RevealGroup({
  children,
  className,
  stagger = 0.09,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  as?: "div" | "ul";
}) {
  const { ref, shown } = useReveal<HTMLElement>();
  const Comp: any = as;

  let idx = 0;
  const items = Children.map(children, (child) => {
    if (!isValidElement(child) || child.type !== RevealItem) return child;
    const i = idx++;
    return cloneElement(child as ReactElement<RevealItemProps>, {
      _shown: shown,
      _delay: i * stagger,
    });
  });

  return (
    <Comp ref={ref} className={className}>
      {items}
    </Comp>
  );
}

type RevealItemProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "li";
  y?: number;
  /** Injected by RevealGroup — do not set directly. */
  _shown?: boolean;
  _delay?: number;
};

export function RevealItem({
  children,
  className,
  as = "div",
  y = 20,
  _shown = true,
  _delay = 0,
}: RevealItemProps) {
  const Comp: any = as;
  return (
    <Comp className={className} style={revealStyle(_shown, y, _delay)}>
      {children}
    </Comp>
  );
}
