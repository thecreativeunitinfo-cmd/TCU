"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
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
  selectedRole?: string;
  onRoleSelect?: (role: string) => void;
}

export function JoinForm({
  defaultRole = "",
  selectedRole = "",
  onRoleSelect,
}: JoinFormProps) {
  const searchParams = useSearchParams();
  const queryRole = selectedRole || searchParams.get("role") || defaultRole;
  const matchedRole = roleTitles.includes(queryRole)
    ? queryRole
    : roleTitles[0];

  const [serverError, setServerError] = useState<string | null>(null);
  const [submittedResult, setSubmittedResult] = useState<{
    whatsappUrl: string;
    name: string;
    role: string;
  } | null>(null);

  const {
    control,
    register,
    handleSubmit,
    reset,
    setValue,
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

  useEffect(() => {
    if (selectedRole && roleTitles.includes(selectedRole)) {
      setValue("role", selectedRole, { shouldValidate: true });
    }
  }, [selectedRole, setValue]);

  const currentCity = useWatch({ control, name: "city" });
  const roleField = register("role");

  const onSubmit = async (values: RegistrationFormValues) => {
    setServerError(null);
    const result = await submitRegistrationAction(values);

    if (!result.ok) {
      setServerError(
        result.error ||
          "Unable to submit right now. Please message us on WhatsApp."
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

  const inputBaseClass =
    "min-h-[46px] w-full rounded-[12px] border-[1.5px] bg-white px-4 py-3 text-base text-navy placeholder:text-ink-muted/60 focus:border-blue sm:text-sm";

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
            <h3 className="font-sans text-2xl font-extrabold text-navy">
              Welcome to the roster, {submittedResult.name}.
            </h3>
            <p className="text-sm leading-relaxed text-ink-muted">
              Your profile for{" "}
              <strong className="text-navy">{submittedResult.role}</strong> has
              been saved. Tap below to introduce yourself on WhatsApp so our
              production desk can tag your portfolio.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <TrackedLink
            href={submittedResult.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            eventParams={{
              location: "join_thank_you",
              role: submittedResult.role,
            }}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-navy px-6 py-3 text-xs font-extrabold uppercase tracking-[0.16em] text-white transition hover:bg-blue"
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
            className="min-h-[46px] rounded-full border-[1.5px] border-navy/25 bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-navy transition hover:border-blue hover:text-blue"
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
            aria-invalid={Boolean(errors.name)}
            placeholder="Your full name"
            {...register("name")}
            className={`${inputBaseClass} ${
              errors.name ? "border-rose-500" : "border-navy/20"
            }`}
          />
          {errors.name ? (
            <p className="mt-1.5 text-xs font-medium text-rose-600">
              {errors.name.message}
            </p>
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
            aria-invalid={Boolean(errors.phone)}
            placeholder="+91 98XXX XXXXX"
            {...register("phone")}
            className={`${inputBaseClass} ${
              errors.phone ? "border-rose-500" : "border-navy/20"
            }`}
          />
          {errors.phone ? (
            <p className="mt-1.5 text-xs font-medium text-rose-600">
              {errors.phone.message}
            </p>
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
            aria-invalid={Boolean(errors.role)}
            {...roleField}
            onChange={(e) => {
              roleField.onChange(e);
              onRoleSelect?.(e.target.value);
            }}
            className={`${inputBaseClass} ${
              errors.role ? "border-rose-500" : "border-navy/20"
            }`}
          >
            {roleTitles.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
          {errors.role ? (
            <p className="mt-1.5 text-xs font-medium text-rose-600">
              {errors.role.message}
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
            aria-invalid={Boolean(errors.availability)}
            {...register("availability")}
            className={`${inputBaseClass} ${
              errors.availability ? "border-rose-500" : "border-navy/20"
            }`}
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

      {/* Quick Base City Pills + Select Fallback */}
      <div>
        <span className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-navy">
          Base City *
        </span>
        <div className="flex flex-wrap gap-2">
          {cityOptions.map((city) => {
            const active = currentCity === city;
            return (
              <button
                key={city}
                type="button"
                onClick={() => setValue("city", city, { shouldValidate: true })}
                className={`min-h-[38px] rounded-full border-[1.5px] px-3.5 py-1.5 text-xs font-bold transition ${
                  active
                    ? "border-navy bg-navy text-white"
                    : "border-navy/18 bg-white text-navy hover:border-blue hover:text-blue"
                }`}
              >
                {city}
              </button>
            );
          })}
        </div>
        <input type="hidden" {...register("city")} />
        {errors.city ? (
          <p className="mt-1.5 text-xs font-medium text-rose-600">
            {errors.city.message}
          </p>
        ) : null}
      </div>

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
          aria-invalid={Boolean(errors.portfolioUrl)}
          placeholder="https://instagram.com/yourhandle"
          {...register("portfolioUrl")}
          className={`${inputBaseClass} ${
            errors.portfolioUrl ? "border-rose-500" : "border-navy/20"
          }`}
        />
        {errors.portfolioUrl ? (
          <p className="mt-1.5 text-xs font-medium text-rose-600">
            {errors.portfolioUrl.message}
          </p>
        ) : null}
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
          className="min-h-[46px] w-full rounded-[12px] border-[1.5px] border-navy/20 bg-white px-4 py-3 text-base text-navy placeholder:text-ink-muted/60 focus:border-blue sm:text-sm"
        />
        {errors.notes ? (
          <p className="mt-1.5 text-xs font-medium text-rose-600">
            {errors.notes.message}
          </p>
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

      <div className="space-y-4 border-t border-navy/10 pt-4">
        <ul className="grid gap-1.5 text-[11px] text-ink-muted sm:grid-cols-3">
          <li>1. Logged directly in Collaborators sheet</li>
          <li>2. Opens prefilled WhatsApp intro</li>
          <li>3. Tagged for upcoming Maharashtra shoots</li>
        </ul>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-navy px-7 py-3.5 text-xs font-extrabold uppercase tracking-[0.16em] text-white transition hover:bg-blue disabled:opacity-60 sm:w-auto"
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
      </div>
    </form>
  );
}
