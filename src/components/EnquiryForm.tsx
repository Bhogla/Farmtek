import { useState, type FormEvent } from "react";
import { Check, Send } from "lucide-react";
import { contactPage } from "../data/pages";

/**
 * Enquiry form. NON-FUNCTIONAL until wired.
 * [PLACEHOLDER] wire to email/backend — confirm the delivery target with the
 * client before launch. On submit we only acknowledge locally; nothing is sent.
 */
export function EnquiryForm() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // [PLACEHOLDER] wire to email/backend here (e.g. POST to a form endpoint).
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        className="flex flex-col items-start gap-4 rounded-2xl bg-surface-raised p-8 sm:p-10"
        role="status"
        aria-live="polite"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-farmtek-red text-white">
          <Check size={24} aria-hidden />
        </span>
        <h3 className="font-display text-2xl font-bold tracking-[-0.01em] text-ink">
          Thanks{name.trim() ? `, ${name.trim().split(" ")[0]}` : ""} — noted.
        </h3>
        <p className="max-w-[42ch] text-[1rem] leading-relaxed text-ink/70">
          We've captured your enquiry and the Farmtek team will get back to you.
          Prefer to talk now? Call or WhatsApp us using the buttons on the page.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="btn btn-outline mt-2 px-5 py-2.5 text-[0.95rem]"
        >
          Send another enquiry
        </button>

        <p className="mt-2 text-[0.8rem] italic text-ink-muted">
          {contactPage.formPlaceholder}
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-5 rounded-2xl bg-surface-raised p-7 sm:p-9"
      noValidate={false}
    >
      <div className="flex flex-col gap-2">
        <label htmlFor="name" className="font-display text-sm font-semibold text-ink">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="field"
          placeholder="Your name"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="contact" className="font-display text-sm font-semibold text-ink">
          Email or phone
        </label>
        <input
          id="contact"
          name="contact"
          type="text"
          required
          autoComplete="email"
          className="field"
          placeholder="How we should reach you"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="font-display text-sm font-semibold text-ink">
          About your project
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="field resize-y"
          placeholder="Location, scale, what you need manufactured…"
        />
      </div>

      <button type="submit" className="btn btn-primary mt-1 w-full sm:w-auto sm:self-start">
        Send enquiry
        <Send size={17} aria-hidden />
      </button>
    </form>
  );
}
