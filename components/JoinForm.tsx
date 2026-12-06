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
        className="space-y-6 rounded-2xl border border-stack-yellow/60 bg-surface p-6 sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-stack-yellow" />
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-stack-yellow">
              Registration logged
            </p>
            <h3 className="font-display text-3xl uppercase tracking-wide text-ink">
              Welcome to the roster, {submittedResult.name}.
            </h3>
            <p className="text-sm leading-relaxed text-ink-muted">
              Your profile for <strong className="text-ink">{submittedResult.role}</strong>{" "}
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
            className="inline-flex items-center gap-2 rounded-full bg-stack-yellow px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.16em] text-black transition hover:bg-stack-orange"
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
            className="rounded-full border border-white/25 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition hover:border-white"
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
      className="space-y-5 rounded-2xl border border-white/15 bg-surface p-5 sm:p-8"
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
            className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-mist"
          >
            Full Name *
          </label>
          <input
            id="join-name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            {...register("name")}
            className="min-h-[44px] w-full rounded-xl border border-white/20 bg-bg px-4 py-3 text-base text-ink placeholder:text-ink-muted/50 focus:border-stack-yellow sm:text-sm"
          />
          {errors.name ? (
            <p className="mt-1.5 text-xs text-stack-red">{errors.name.message}</p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="join-phone"
            className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-mist"
          >
            Phone / WhatsApp Number *
          </label>
          <input
            id="join-phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98XXX XXXXX"
            {...register("phone")}
            className="min-h-[44px] w-full rounded-xl border border-white/20 bg-bg px-4 py-3 text-base text-ink placeholder:text-ink-muted/50 focus:border-stack-yellow sm:text-sm"
          />
          {errors.phone ? (
            <p className="mt-1.5 text-xs text-stack-red">{errors.phone.message}</p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="join-role"
            className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-mist"
          >
            Primary Craft / Role *
          </label>
          <select
            id="join-role"
            {...register("role")}
            className="min-h-[44px] w-full rounded-xl border border-white/20 bg-bg px-4 py-3 text-base text-ink focus:border-stack-yellow sm:text-sm"
          >
            {roleTitles.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
          {errors.role ? (
            <p className="mt-1.5 text-xs text-stack-red">{errors.role.message}</p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="join-city"
            className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-mist"
          >
            Base City *
          </label>
          <select
            id="join-city"
            {...register("city")}
            className="min-h-[44px] w-full rounded-xl border border-white/20 bg-bg px-4 py-3 text-base text-ink focus:border-stack-yellow sm:text-sm"
          >
            {cityOptions.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
          {errors.city ? (
            <p className="mt-1.5 text-xs text-stack-red">{errors.city.message}</p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="join-portfolio"
            className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-mist"
          >
            Portfolio / Reel / Instagram Link *
          </label>
          <input
            id="join-portfolio"
            type="url"
            placeholder="https://instagram.com/yourhandle"
            {...register("portfolioUrl")}
            className="min-h-[44px] w-full rounded-xl border border-white/20 bg-bg px-4 py-3 text-base text-ink placeholder:text-ink-muted/50 focus:border-stack-yellow sm:text-sm"
          />
          {errors.portfolioUrl ? (
            <p className="mt-1.5 text-xs text-stack-red">
              {errors.portfolioUrl.message}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="join-availability"
            className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-mist"
          >
            Availability *
          </label>
          <select
            id="join-availability"
            {...register("availability")}
            className="min-h-[44px] w-full rounded-xl border border-white/20 bg-bg px-4 py-3 text-base text-ink focus:border-stack-yellow sm:text-sm"
          >
            {availabilityOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.availability ? (
            <p className="mt-1.5 text-xs text-stack-red">
              {errors.availability.message}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label
          htmlFor="join-notes"
          className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-mist"
        >
          Gear, Software, or Experience Notes (Optional)
        </label>
        <textarea
          id="join-notes"
          rows={3}
          placeholder="e.g. Sony FX3, Premiere Pro, Figma, or recent local brand campaigns..."
          {...register("notes")}
          className="min-h-[44px] w-full rounded-xl border border-white/20 bg-bg px-4 py-3 text-base text-ink placeholder:text-ink-muted/50 focus:border-stack-yellow sm:text-sm"
        />
        {errors.notes ? (
          <p className="mt-1.5 text-xs text-stack-red">{errors.notes.message}</p>
        ) : null}
      </div>

      {serverError ? (
        <div
          role="alert"
          className="rounded-xl border border-stack-red/60 bg-stack-red/10 px-4 py-3 text-xs text-ink"
        >
          {serverError}
        </div>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-stack-yellow px-7 py-3.5 text-xs font-extrabold uppercase tracking-[0.16em] text-black transition hover:bg-stack-orange disabled:opacity-60 sm:w-auto"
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
