import clsx, { type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Class composer: clsx semantics + Tailwind conflict resolution. */
export function cx(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
