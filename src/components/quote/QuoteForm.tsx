"use client";

import { FormEvent, useState } from "react";
import { serviceGroups } from "@/data/services";
import { sendContact } from "@/app/api/enpoints/rest-api/contact";
import { businessTypes, teamSizes, timelines } from "@/data/quote";

type Status = "idle" | "sending" | "sent" | "error";

const fieldClass =
  "mt-1.5 w-full rounded-lg border border-line bg-white px-4 py-3 text-base outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/30";

export default function QuoteForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setMessage("");
    const form = event.currentTarget;
    const formData = new FormData(form);

    const result = await sendContact({
      type: "quote",
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      company: formData.get("company"),
      services: formData.getAll("services"),
      businessType: formData.get("businessType"),
      teamSize: formData.get("teamSize"),
      timeline: formData.get("timeline"),
      details: formData.get("details"),
      website: formData.get("website"),
    });

    if (result.error) {
      setStatus("error");
      setMessage(result.message);
      return;
    }

    setStatus("sent");
    setMessage("Thank you. We have received your request and will be in touch soon.");
    form.reset();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-semibold">
          Your name
          <input name="name" required maxLength={100} autoComplete="name" className={fieldClass} />
        </label>
        <label className="block text-sm font-semibold">
          Email address
          <input name="email" type="email" required maxLength={150} autoComplete="email" className={fieldClass} />
        </label>
        <label className="block text-sm font-semibold">
          Phone
          <input name="phone" type="tel" maxLength={30} autoComplete="tel" className={fieldClass} />
        </label>
        <label className="block text-sm font-semibold">
          Company or organisation (optional)
          <input name="company" maxLength={120} autoComplete="organization" className={fieldClass} />
        </label>
      </div>

      <fieldset>
        <legend className="text-sm font-semibold">What do you need help with?</legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {serviceGroups.map((group) => (
            <label key={group.id} className="flex items-center gap-3 rounded-lg border border-line px-4 py-3 text-sm font-semibold">
              <input type="checkbox" name="services" value={group.title} className="h-4 w-4 accent-teal-600" />
              {group.title}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-3">
        <label className="block text-sm font-semibold">
          Type of client
          <select name="businessType" className={fieldClass} defaultValue={businessTypes[0]}>
            {businessTypes.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-semibold">
          Team size
          <select name="teamSize" className={fieldClass} defaultValue={teamSizes[0]}>
            {teamSizes.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-semibold">
          When do you need it?
          <select name="timeline" className={fieldClass} defaultValue={timelines[0]}>
            {timelines.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
      </div>

      <label className="block text-sm font-semibold">
        Tell us about your project
        <textarea name="details" required minLength={10} maxLength={3000} rows={6} className={fieldClass} />
      </label>

      <div className="hidden" aria-hidden="true">
        <label>
          Leave this empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <button type="submit" disabled={status === "sending"} className="btn btn-primary disabled:opacity-60">
        {status === "sending" ? "Sending..." : "Send quote request"}
      </button>

      <p role="status" aria-live="polite" className={`text-sm font-semibold ${status === "error" ? "text-red-700" : "text-teal-700"}`}>
        {message}
      </p>
    </form>
  );
}
