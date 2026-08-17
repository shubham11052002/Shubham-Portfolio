"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactFormSchema, type ContactFormValues } from "@/lib/validations";

const fieldClasses =
  "w-full rounded-sm border border-line bg-paper px-4 py-2.5 text-sm text-ink placeholder:text-muted focus:border-accent";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
  });

  async function onSubmit() {
    // NOTE: form is validated on the client only for now.
    // Wire this up to an email/API route (e.g. Resend, an /api/contact
    // route handler, or a form service) when ready to receive messages.
    await new Promise((resolve) => setTimeout(resolve, 500));
    setStatus("sent");
    reset();
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-md border border-line bg-paper-raised p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="font-mono text-xs uppercase tracking-wider text-muted">
            Name
          </label>
          <input
            id="name"
            className={`mt-2 ${fieldClasses}`}
            placeholder="Your full name"
            {...register("name")}
          />
          {errors.name ? (
            <p className="mt-1.5 text-xs text-danger">{errors.name.message}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="email" className="font-mono text-xs uppercase tracking-wider text-muted">
            Email
          </label>
          <input
            id="email"
            type="email"
            className={`mt-2 ${fieldClasses}`}
            placeholder="you@example.com"
            {...register("email")}
          />
          {errors.email ? (
            <p className="mt-1.5 text-xs text-danger">{errors.email.message}</p>
          ) : null}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="subject" className="font-mono text-xs uppercase tracking-wider text-muted">
          Subject
        </label>
        <input
          id="subject"
          className={`mt-2 ${fieldClasses}`}
          placeholder="What's this about?"
          {...register("subject")}
        />
        {errors.subject ? (
          <p className="mt-1.5 text-xs text-danger">{errors.subject.message}</p>
        ) : null}
      </div>

      <div className="mt-5">
        <label htmlFor="message" className="font-mono text-xs uppercase tracking-wider text-muted">
          Message
        </label>
        <textarea
          id="message"
          rows={5}
          className={`mt-2 resize-none ${fieldClasses}`}
          placeholder="Tell me a bit about the role or project..."
          {...register("message")}
        />
        {errors.message ? (
          <p className="mt-1.5 text-xs text-danger">{errors.message.message}</p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 inline-flex items-center gap-2 rounded-sm bg-accent px-5 py-3 font-mono text-sm text-paper transition-transform hover:-translate-y-0.5 disabled:opacity-60"
      >
        {isSubmitting ? "Sending..." : "Send Message"}
      </button>

      {status === "sent" ? (
        <p className="mt-4 font-mono text-xs text-accent">
          Message captured. I&apos;ll get back to you at the address you
          provided.
        </p>
      ) : null}
    </form>
  );
}
