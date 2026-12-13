"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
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
    register,
    handleSubmit,
    reset,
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

  const onSubmit = async (values: EnquiryFormValues) => {
    setServerError(null);
    const result = await submitEnquiryAction(values);

    if (!result.ok) {
      setServerError(
        result.error || "Unable to submit right now. Please try WhatsApp directly."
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
              Enquiry received
            </p>
            <h3 className="font-display text-3xl uppercase tracking-wide text-navy">
              Thank you, {submittedResult.name}.
            </h3>
            <p className="text-sm leading-relaxed text-ink-muted">
              Your brief for <strong className="text-navy">{submittedResult.service}</strong>{" "}
              is ready. Continue directly on WhatsApp for the fastest response from our studio.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <TrackedLink
            href={submittedResult.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            eventParams={{ location: "enquiry_thank_you", service: submittedResult.service }}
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
      className="space-y-5 rounded-[14px] border-[1.5px] border-navy/15 bg-paper p-5 sm:p-8"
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
            placeholder="e.g. Aarav Deshmukh"
            {...register("name")}
            className="min-h-[44px] w-full rounded-[12px] border-[1.5px] border-navy/20 bg-white px-4 py-3 text-base text-charcoal placeholder:text-ink-muted/60 focus:border-blue sm:text-sm"
          />
          {errors.name ? (
            <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.name.message}</p>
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
            htmlFor="enquiry-email"
            className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-navy"
          >
            Email (Optional)
          </label>
          <input
            id="enquiry-email"
            type="email"
            autoComplete="email"
            placeholder="you@brand.com"
            {...register("email")}
            className="min-h-[44px] w-full rounded-[12px] border-[1.5px] border-navy/20 bg-white px-4 py-3 text-base text-charcoal placeholder:text-ink-muted/60 focus:border-blue sm:text-sm"
          />
          {errors.email ? (
            <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.email.message}</p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="enquiry-city"
            className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-navy"
          >
            City *
          </label>
          <select
            id="enquiry-city"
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

      <div>
        <label
          htmlFor="enquiry-service"
          className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-navy"
        >
          Service Needed *
        </label>
        <select
          id="enquiry-service"
          {...register("service")}
          className="min-h-[44px] w-full rounded-[12px] border-[1.5px] border-navy/20 bg-white px-4 py-3 text-base text-charcoal focus:border-blue sm:text-sm"
        >
          {serviceTitles.map((title) => (
            <option key={title} value={title}>
              {title}
            </option>
          ))}
        </select>
        {errors.service ? (
          <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.service.message}</p>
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
          placeholder="Share your brand name, current goals, and timeline..."
          {...register("message")}
          className="min-h-[44px] w-full rounded-[12px] border-[1.5px] border-navy/20 bg-white px-4 py-3 text-base text-charcoal placeholder:text-ink-muted/60 focus:border-blue sm:text-sm"
        />
        {errors.message ? (
          <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.message.message}</p>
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
              Saving Enquiry...
            </>
          ) : (
            <>
              Submit &amp; Continue on WhatsApp
              <ArrowUpRight className="h-4 w-4" />
            </>
          )}
        </button>

        <p className="text-[11px] text-ink-muted">
          Saved directly for our team, then opens WhatsApp.
        </p>
      </div>
    </form>
  );
}
