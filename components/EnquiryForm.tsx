"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight, CheckCircle2, Loader2 } from "lucide-react";
import {
  cityOptions,
  enquirySchema,
  serviceTitles,
  type EnquiryFormValues,
} from "@/lib/validation";
import { submitEnquiryAction } from "@/app/actions/submit-enquiry";
import { track } from "@/lib/tracking";
import { TrackedLink } from "@/components/TrackedLink";

interface EnquiryFormProps {
  defaultService?: string;
  sourcePage?: string;
}

const FEATURED_SERVICES = serviceTitles.slice(0, 5);

export function EnquiryForm({
  defaultService = "",
  sourcePage = "/contact",
}: EnquiryFormProps) {
  const searchParams = useSearchParams();
  const queryService = searchParams.get("service") || defaultService;
  const matchedService = serviceTitles.includes(queryService)
    ? queryService
    : serviceTitles[0];

  const [serverError, setServerError] = useState<string | null>(null);
  const [submittedResult, setSubmittedResult] = useState<{
    whatsappUrl: string;
    webhookSaved: boolean;
    name: string;
    service: string;
  } | null>(null);

  const {
    control,
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      service: matchedService,
      city: cityOptions[0],
      message: "",
      website: "",
      sourcePage,
    },
  });

  const currentService = useWatch({ control, name: "service" });
  const currentCity = useWatch({ control, name: "city" });

  const onSubmit = async (values: EnquiryFormValues) => {
    setServerError(null);
    const result = await submitEnquiryAction(values);

    if (!result.ok) {
      setServerError(
        result.error ||
          "Unable to submit right now. Please try WhatsApp directly."
      );
      return;
    }

    track("generate_lead", {
      service: values.service,
      city: values.city,
      webhook_saved: result.webhookSaved,
    });

    setSubmittedResult({
      whatsappUrl: result.whatsappUrl,
      webhookSaved: result.webhookSaved,
      name: values.name,
      service: values.service,
    });
  };

  const inputBaseClass =
    "min-h-[46px] w-full rounded-[12px] border-[1.5px] bg-white px-4 py-3 text-base text-navy placeholder:text-ink-muted/60 focus:border-blue sm:text-sm";

  if (submittedResult) {
    return (
      <div
        role="status"
        className="space-y-6 rounded-[14px] border-[1.5px] border-blue bg-white p-6 sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-blue" />
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue">
              Enquiry received
            </p>
            <h3 className="font-sans text-2xl font-extrabold text-navy">
              Thank you, {submittedResult.name}.
            </h3>
            <p className="text-sm leading-relaxed text-ink-muted">
              Your brief for{" "}
              <strong className="text-navy">{submittedResult.service}</strong>{" "}
              is ready. Continue directly on WhatsApp for the fastest response
              from our studio.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <TrackedLink
            href={submittedResult.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            eventParams={{
              location: "enquiry_thank_you",
              service: submittedResult.service,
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
            className="min-h-[46px] rounded-full border-[1.5px] border-navy/25 bg-paper px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-navy transition hover:border-blue hover:text-blue"
          >
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5 rounded-[14px] border-[1.5px] border-navy/15 bg-white p-5 sm:p-8"
    >
      {/* Honeypot field hidden from human visitors */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="enquiry-website">Website</label>
        <input
          id="enquiry-website"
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
            htmlFor="enquiry-name"
            className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-navy"
          >
            Your Name *
          </label>
          <input
            id="enquiry-name"
            type="text"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            placeholder="e.g. Aarav Deshmukh"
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
            htmlFor="enquiry-phone"
            className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-navy"
          >
            Phone / WhatsApp Number *
          </label>
          <input
            id="enquiry-phone"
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

      <div>
        <label
          htmlFor="enquiry-email"
          className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-navy"
        >
          Email (Optional)
        </label>
        <input
          id="enquiry-email"
          type="email"
          autoComplete="email"
          aria-invalid={Boolean(errors.email)}
          placeholder="you@brand.com"
          {...register("email")}
          className={`${inputBaseClass} ${
            errors.email ? "border-rose-500" : "border-navy/20"
          }`}
        />
        {errors.email ? (
          <p className="mt-1.5 text-xs font-medium text-rose-600">
            {errors.email.message}
          </p>
        ) : null}
      </div>

      {/* City Quick-Pick Pills */}
      <div>
        <span className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-navy">
          City *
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
                    : "border-navy/18 bg-paper text-navy hover:border-blue hover:text-blue"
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

      {/* Service Quick-Pick Chips + Full Dropdown */}
      <div className="space-y-2.5">
        <label
          htmlFor="enquiry-service"
          className="block text-xs font-bold uppercase tracking-[0.16em] text-navy"
        >
          Service Needed *
        </label>
        <div className="flex flex-wrap gap-1.5">
          {FEATURED_SERVICES.map((title) => {
            const active = currentService === title;
            return (
              <button
                key={title}
                type="button"
                onClick={() =>
                  setValue("service", title, { shouldValidate: true })
                }
                className={`min-h-[40px] rounded-full border px-3.5 py-2 text-[11px] font-bold transition ${
                  active
                    ? "border-blue bg-blue text-white"
                    : "border-navy/15 bg-paper text-navy hover:border-blue hover:text-blue"
                }`}
              >
                {title}
              </button>
            );
          })}
        </div>
        <select
          id="enquiry-service"
          aria-invalid={Boolean(errors.service)}
          {...register("service")}
          className={`${inputBaseClass} ${
            errors.service ? "border-rose-500" : "border-navy/20"
          }`}
        >
          {serviceTitles.map((title) => (
            <option key={title} value={title}>
              {title}
            </option>
          ))}
        </select>
        {errors.service ? (
          <p className="mt-1.5 text-xs font-medium text-rose-600">
            {errors.service.message}
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor="enquiry-message"
          className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-navy"
        >
          Project Brief *
        </label>
        <textarea
          id="enquiry-message"
          rows={4}
          aria-invalid={Boolean(errors.message)}
          placeholder="Share your brand name, current goals, and timeline..."
          {...register("message")}
          className={`min-h-[46px] w-full rounded-[12px] border-[1.5px] bg-white px-4 py-3 text-base text-navy placeholder:text-ink-muted/60 focus:border-blue sm:text-sm ${
            errors.message ? "border-rose-500" : "border-navy/20"
          }`}
        />
        {errors.message ? (
          <p className="mt-1.5 text-xs font-medium text-rose-600">
            {errors.message.message}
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
          <li>1. Saved directly for TCU team</li>
          <li>2. Opens prefilled WhatsApp brief</li>
          <li>3. Direct reply from studio ops</li>
        </ul>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-navy px-7 py-3.5 text-xs font-extrabold uppercase tracking-[0.16em] text-white transition hover:bg-blue disabled:opacity-60 sm:w-auto"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Saving Enquiry...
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
