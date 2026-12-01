"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import { serviceGroups } from "@/data/services";
import { contactContent, contactServiceOptions } from "@/data/contact";
import { sendContact } from "@/app/api/enpoints/rest-api/contact";
import ContactToast from "./ContactToast";

type Status = "idle" | "sending" | "sent" | "error";

const fieldClass =
  "mt-1.5 w-full rounded-lg border border-line bg-white px-4 py-3 text-base outline-none transition-colors focus:border-teal-500 focus:ring-2 focus:ring-teal-500/30 disabled:opacity-60";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [showToast, setShowToast] = useState(false);
  const [service, setService] = useState<string>(contactServiceOptions.default);

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("service");
    if (!requested) return;
    const options: string[] = [contactServiceOptions.default, contactServiceOptions.freeCheck, ...serviceGroups.map((group) => group.title)];
    if (options.includes(requested)) setService(requested);
  }, []);

  const closeToast = useCallback(() => setShowToast(false), []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setMessage("");
    const form = event.currentTarget;
    const formData = new FormData(form);

    const result = await sendContact({
      type: "contact",
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      service: formData.get("service"),
      message: formData.get("message"),
      website: formData.get("website"),
    });

    if (result.error) {
      setStatus("error");
      setMessage(result.message);
      return;
    }

    setStatus("sent");
    setMessage(contactContent.form.success);
    setShowToast(true);
    form.reset();
    setService(contactServiceOptions.default);
  }

  const disabled = status === "sending";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {showToast && <ContactToast onDone={closeToast} />}

      <div className="grid gap-5 sm:grid-cols-2">
        <label data-reveal className="block text-sm font-semibold">
          Your name
          <input name="name" required maxLength={100} autoComplete="name" disabled={disabled} className={fieldClass} />
        </label>
        <label data-reveal className="block text-sm font-semibold">
          Email address
          <input
            name="email"
            type="email"
            required
            maxLength={150}
            autoComplete="email"
            disabled={disabled}
            className={fieldClass}
          />
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label data-reveal className="block text-sm font-semibold">
          Phone (optional)
          <input name="phone" type="tel" maxLength={30} autoComplete="tel" disabled={disabled} className={fieldClass} />
        </label>
        <label data-reveal className="block text-sm font-semibold">
          I am interested in
          <select
            name="service"
            className={fieldClass}
            value={service}
            onChange={(event) => setService(event.target.value)}
            disabled={disabled}
          >
            <option>{contactServiceOptions.default}</option>
            <option>{contactServiceOptions.freeCheck}</option>
            {serviceGroups.map((group) => (
              <option key={group.id}>{group.title}</option>
            ))}
          </select>
        </label>
      </div>
      <label data-reveal className="block text-sm font-semibold">
        Message
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={3000}
          rows={6}
          disabled={disabled}
          className={`${fieldClass} resize-y`}
        />
      </label>

      <div className="hidden" aria-hidden="true">
        <label>
          Leave this empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div data-reveal>
        <button type="submit" disabled={disabled} className="btn btn-primary w-full disabled:opacity-60 sm:w-auto">
          {disabled ? "Sending..." : "Send message"}
        </button>
      </div>

      <p
        role="status"
        aria-live="polite"
        className={`text-sm font-semibold ${status === "error" ? "text-red-700" : "text-teal-700"}`}
      >
        {message}
      </p>
    </form>
  );
}
