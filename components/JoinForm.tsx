"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight, CheckCircle2, Loader2 } from "lucide-react";
import {
  cityOptions,
  registrationSchema,
  roleTitles,
  type RegistrationFormValues,
} from "@/lib/validation";
import { availabilityOptions } from "@/content/roles";
import { submitRegistrationAction } from "@/app/actions/submit-registration";
import { track } from "@/lib/tracking";
import { TrackedLink } from "@/components/TrackedLink";

interface JoinFormProps {
  defaultRole?: string;
}

export function JoinForm({ defaultRole = "" }: JoinFormProps) {
  const searchParams = useSearchParams();
  const queryRole = searchParams.get("role") || defaultRole;
  const matchedRole = roleTitles.includes(queryRole) ? queryRole : roleTitles[0];

  const [serverError, setServerError] = useState<string | null>(null);
  const [submittedResult, setSubmittedResult] = useState<{
    whatsappUrl: string;
    name: string;
    role: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RegistrationFormValues>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      name: "",
      phone: "",
      role: matchedRole,
      city: cityOptions[0],
      portfolioUrl: "",
      availability: availabilityOptions[0],
      notes: "",
      website: "",
      sourcePage: "/join",
    },
  });

  const onSubmit = async (values: RegistrationFormValues) => {
    setServerError(null);
    const result = await submitRegistrationAction(values);

    if (!result.ok) {
      setServerError(
        result.error || "Unable to submit right now. Please message us on WhatsApp."
      );
      return;
    }

    track("collaborator_signup", {
      role: values.role,
      city: values.city,
      webhook_saved: result.webhookSaved,
    });

    setSubmittedResult({
      whatsappUrl: result.whatsappUrl,
      name: values.name,
      role: values.role,
    });
  };

  if (submittedResult) {
    return (
      <div
        role="status"
        className="space-y-6 rounded-[14px] border-[1.5px] border-blue bg-paper p-6 sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-blue" />
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue">
              Registration logged
            </p>
            <h3 className="font-display text-3xl uppercase tracking-wide text-navy">
              Welcome to the roster, {submittedResult.name}.
            </h3>
            <p className="text-sm leading-relaxed text-ink-muted">
              Your profile for <strong className="text-navy">{submittedResult.role}</strong>{" "}
              has been saved. Tap below to introduce yourself on WhatsApp so our production desk
              can tag your portfolio.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <TrackedLink
            href={submittedResult.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            eventParams={{ location: "join_thank_you", role: submittedResult.role }}
            className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.16em] text-white transition hover:bg-blue"
          >
            Continue on WhatsApp
            <ArrowUpRight className="h-4 w-4" />
          </TrackedLink>

          <button
            type="button"
            onClick={() => {
              setSubmittedResult(null);
              reset();
            }}
            className="rounded-full border-[1.5px] border-navy/25 bg-white px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy transition hover:border-blue hover:text-blue"
          >
            Register another role
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5 rounded-[14px] border-[1.5px] border-navy/15 bg-paper p-5 sm:p-8"
    >
      <div className="hidden" aria-hidden="true">
        <label htmlFor="join-website">Website</label>
        <input
          id="join-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <input type="hidden" {...register("sourcePage")} />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="join-name"
            className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-navy"
          >
            Full Name *
          </label>
          <input
            id="join-name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            {...register("name")}
            className="min-h-[44px] w-full rounded-[12px] border-[1.5px] border-navy/20 bg-white px-4 py-3 text-base text-charcoal placeholder:text-ink-muted/60 focus:border-blue sm:text-sm"
          />
          {errors.name ? (
            <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.name.message}</p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="join-phone"
            className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-navy"
          >
            Phone / WhatsApp Number *
          </label>
          <input
            id="join-phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98XXX XXXXX"
            {...register("phone")}
            className="min-h-[44px] w-full rounded-[12px] border-[1.5px] border-navy/20 bg-white px-4 py-3 text-base text-charcoal placeholder:text-ink-muted/60 focus:border-blue sm:text-sm"
          />
          {errors.phone ? (
            <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.phone.message}</p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="join-role"
            className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-navy"
          >
            Primary Craft / Role *
          </label>
          <select
            id="join-role"
            {...register("role")}
            className="min-h-[44px] w-full rounded-[12px] border-[1.5px] border-navy/20 bg-white px-4 py-3 text-base text-charcoal focus:border-blue sm:text-sm"
          >
            {roleTitles.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
          {errors.role ? (
            <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.role.message}</p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="join-city"
            className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-navy"
          >
            Base City *
          </label>
          <select
            id="join-city"
            {...register("city")}
            className="min-h-[44px] w-full rounded-[12px] border-[1.5px] border-navy/20 bg-white px-4 py-3 text-base text-charcoal focus:border-blue sm:text-sm"
          >
            {cityOptions.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
          {errors.city ? (
            <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.city.message}</p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="join-portfolio"
            className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-navy"
          >
            Portfolio / Reel / Instagram Link *
          </label>
          <input
            id="join-portfolio"
            type="url"
            placeholder="https://instagram.com/yourhandle"
            {...register("portfolioUrl")}
            className="min-h-[44px] w-full rounded-[12px] border-[1.5px] border-navy/20 bg-white px-4 py-3 text-base text-charcoal placeholder:text-ink-muted/60 focus:border-blue sm:text-sm"
          />
          {errors.portfolioUrl ? (
            <p className="mt-1.5 text-xs font-medium text-rose-600">
              {errors.portfolioUrl.message}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="join-availability"
            className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-navy"
          >
            Availability *
          </label>
          <select
            id="join-availability"
            {...register("availability")}
            className="min-h-[44px] w-full rounded-[12px] border-[1.5px] border-navy/20 bg-white px-4 py-3 text-base text-charcoal focus:border-blue sm:text-sm"
          >
            {availabilityOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.availability ? (
            <p className="mt-1.5 text-xs font-medium text-rose-600">
              {errors.availability.message}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label
          htmlFor="join-notes"
          className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-navy"
        >
          Gear, Software, or Experience Notes (Optional)
        </label>
        <textarea
          id="join-notes"
          rows={3}
          placeholder="e.g. Sony FX3, Premiere Pro, Figma, or recent local brand campaigns..."
          {...register("notes")}
          className="min-h-[44px] w-full rounded-[12px] border-[1.5px] border-navy/20 bg-white px-4 py-3 text-base text-charcoal placeholder:text-ink-muted/60 focus:border-blue sm:text-sm"
        />
        {errors.notes ? (
          <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.notes.message}</p>
        ) : null}
      </div>

      {serverError ? (
        <div
          role="alert"
          className="rounded-xl border border-rose-500/50 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-800"
        >
          {serverError}
        </div>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-navy px-7 py-3.5 text-xs font-extrabold uppercase tracking-[0.16em] text-white transition hover:bg-blue disabled:opacity-60 sm:w-auto"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Registering...
            </>
          ) : (
            <>
              Submit &amp; Continue on WhatsApp
              <ArrowUpRight className="h-4 w-4" />
            </>
          )}
        </button>

        <p className="text-[11px] text-ink-muted">
          Saved to our Collaborators sheet, then opens WhatsApp.
        </p>
      </div>
    </form>
  );
}
