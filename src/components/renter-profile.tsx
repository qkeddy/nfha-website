"use client";

import { useRef } from "react";
import { X } from "lucide-react";
import { site } from "@/lib/site";

const hamlets = [
  "Orient",
  "East Marion",
  "Greenport",
  "Southold",
  "Peconic",
  "Cutchogue",
  "New Suffolk",
  "Mattituck",
  "Laurel",
  "Shelter Island",
  "Anywhere on the North Fork",
];

const sources = [
  "Friend or family",
  "Employer",
  "Social media",
  "Web search",
  "Town or Village office",
  "Local news",
  "Community event",
  "Other",
];

const inputClass =
  "h-12 w-full rounded-xl border border-sand-deep bg-white px-4 text-ink placeholder:text-ink-soft/60 focus:border-brand focus:outline-none";

/**
 * "Create Renter Profile" button and pop-up form (12-3-26 updates).
 *
 * Until a CRM is connected, the form opens a pre-addressed email to the
 * office, the same way the contact and newsletter forms work, so no profile is
 * silently lost. There is no account system yet, so it asks for no password.
 */
export function RenterProfile({ className = "" }: { className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        className={`inline-flex items-center justify-center rounded-full bg-red px-6 py-3 text-sm font-bold tracking-wide text-white uppercase transition-colors hover:bg-red-deep ${className}`}
      >
        Create renter profile
      </button>

      <dialog
        ref={dialog}
        aria-labelledby="rp-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-xl rounded-3xl bg-white p-0 text-ink shadow-2xl backdrop:bg-brand-night/60"
      >
        <div className="relative p-6 sm:p-10">
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="absolute top-4 right-4 rounded-full p-2 text-ink-soft hover:bg-sand"
            aria-label="Close"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          <h2 id="rp-title" className="pr-8 text-3xl font-bold text-brand-night">
            Create Your Renter Profile
          </h2>
          <p className="mt-3 text-ink-soft">
            Creating a renter profile is fast, free and easy. This includes
            information like household size, housing budget, and employment
            information that we use to match you to potential homes.
          </p>
          <form
            action={`mailto:${site.email}?subject=Renter%20profile`}
            method="post"
            encType="text/plain"
            className="mt-6 grid gap-4 sm:grid-cols-2"
          >
            <div>
              <label htmlFor="rp-first" className="mb-1.5 block text-sm font-bold">
                First Name<span className="text-red">*</span>
              </label>
              <input id="rp-first" name="first_name" required autoComplete="given-name" className={inputClass} />
            </div>
            <div>
              <label htmlFor="rp-last" className="mb-1.5 block text-sm font-bold">
                Last Name<span className="text-red">*</span>
              </label>
              <input id="rp-last" name="last_name" required autoComplete="family-name" className={inputClass} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="rp-phone" className="mb-1.5 block text-sm font-bold">
                Phone<span className="text-red">*</span>
              </label>
              <input id="rp-phone" name="phone" type="tel" required autoComplete="tel" className={inputClass} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="rp-email" className="mb-1.5 block text-sm font-bold">
                Email<span className="text-red">*</span>
              </label>
              <input id="rp-email" name="email" type="email" required autoComplete="email" className={inputClass} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="rp-hamlet" className="mb-1.5 block text-sm font-bold">
                In which North Fork hamlet would you like to live?<span className="text-red">*</span>
              </label>
              <select id="rp-hamlet" name="hamlet" required defaultValue="" className={inputClass}>
                <option value="" disabled>
                  Select
                </option>
                {hamlets.map((h) => (
                  <option key={h}>{h}</option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="rp-source" className="mb-1.5 block text-sm font-bold">
                How did you hear about the North Fork Housing Alliance?<span className="text-red">*</span>
              </label>
              <select id="rp-source" name="heard_about_us" required defaultValue="" className={inputClass}>
                <option value="" disabled>
                  Select
                </option>
                {sources.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
            <button
              type="submit"
              className="mt-2 h-13 rounded-xl bg-red px-6 font-bold tracking-wide text-white uppercase transition-colors hover:bg-red-deep sm:col-span-2"
            >
              Register
            </button>
          </form>
        </div>
      </dialog>
    </>
  );
}
