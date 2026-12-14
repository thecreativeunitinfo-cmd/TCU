"use client";

import React, { Suspense, useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { collaboratorProcess, collaboratorRoles } from "@/content/roles";
import { siteConfig } from "@/content/site";
import { JoinForm } from "@/components/JoinForm";

const STEP_COLORS = ["#EE00AE", "#7DCDCB", "#F06522"];

export function JoinShowcase() {
  const [selectedRole, setSelectedRole] = useState<string>("");

  const handleSelectRoleCard = (roleTitle: string) => {
    setSelectedRole(roleTitle);
    const el = document.getElementById("register-form");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* Interactive 8 Collaborator Roles */}
      <section className="border-b border-navy/12 bg-paper py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
                Eight Disciplines
              </p>
              <h2 className="font-display text-3xl uppercase leading-none text-navy sm:text-4xl">
                Who We Collaborate With
              </h2>
            </div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-blue">
              Tap any discipline to pre-fill your application ↓
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {collaboratorRoles.map((role) => {
              const isSelected = selectedRole === role.title;
              return (
                <button
                  key={role.slug}
                  type="button"
                  onClick={() => handleSelectRoleCard(role.title)}
                  aria-pressed={isSelected}
                  className={`group flex h-full flex-col justify-between overflow-hidden rounded-[14px] border-[1.5px] bg-white text-left transition ${
                    isSelected
                      ? "tcu-offset-blue border-navy"
                      : "border-navy/15 hover:-translate-y-0.5 hover:border-blue"
                  }`}
                >
                  <div>
                    <span
                      className="block h-1.5 w-full"
                      style={{ backgroundColor: role.accentColor }}
                      aria-hidden="true"
                    />
                    <div className="space-y-2 p-5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-2xl leading-none text-blue">
                          {role.number}
                        </span>
                        {isSelected ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-navy px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-lime">
                            <Check className="h-3 w-3" aria-hidden="true" />
                            Selected
                          </span>
                        ) : null}
                      </div>
                      <h3 className="font-sans text-[19px] font-extrabold leading-snug text-navy group-hover:text-blue">
                        {role.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-ink-muted">
                        {role.description}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-navy/10 bg-paper/60 px-5 py-2.5">
                    <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-blue">
                      {isSelected
                        ? "Highlighted in form ↓"
                        : "Apply as this role →"}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Registration Form + 3-Step Onboarding */}
      <section
        id="register-form"
        className="scroll-mt-24 bg-white py-12 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Registration Form (First on mobile, right column on desktop) */}
            <div className="order-1 min-w-0 lg:order-2 lg:col-span-7">
              <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                <div className="space-y-1">
                  <h2 className="font-display text-3xl uppercase text-navy">
                    Collaborator Registration
                  </h2>
                  <p className="text-sm text-ink-muted">
                    Fill in your craft, base city, and a link to your best work.
                  </p>
                </div>
                {selectedRole ? (
                  <span className="rounded-full border border-blue/25 bg-paper px-3 py-1 text-xs font-bold text-blue">
                    Role: {selectedRole}
                  </span>
                ) : null}
              </div>

              <Suspense
                fallback={
                  <div className="rounded-[14px] border-[1.5px] border-navy/15 bg-paper p-8 text-sm text-ink-muted">
                    Loading registration form...
                  </div>
                }
              >
                <JoinForm
                  selectedRole={selectedRole}
                  onRoleSelect={setSelectedRole}
                />
              </Suspense>
            </div>

            {/* 3-Step Onboarding & Studio Context */}
            <div className="order-2 min-w-0 space-y-6 lg:order-1 lg:col-span-5">
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue">
                  3-Step Onboarding
                </p>
                <h2 className="font-display text-3xl uppercase text-navy sm:text-4xl">
                  How Collaborations Work
                </h2>
              </div>

              <div className="space-y-4">
                {collaboratorProcess.map((item, idx) => (
                  <div
                    key={item.step}
                    className="overflow-hidden rounded-[14px] border-[1.5px] border-navy/15 bg-paper"
                  >
                    <span
                      aria-hidden="true"
                      className="block h-1.5 w-full"
                      style={{
                        backgroundColor: STEP_COLORS[idx % STEP_COLORS.length],
                      }}
                    />
                    <div className="p-5">
                      <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-blue">
                        {item.step}
                      </span>
                      <h3 className="mt-1 font-sans text-[19px] font-extrabold text-navy">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-[14px] border-[1.5px] border-navy bg-navy p-5 text-white">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-lime">
                  Studio Culture · Inside TCU
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/80">
                  See how our crew works on location across Chhatrapati
                  Sambhajinagar, Pune, Mumbai, and Nashik before applying.
                </p>
                <a
                  href={siteConfig.socials.instagramInside.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-lime transition hover:text-white"
                >
                  Open {siteConfig.socials.instagramInside.handle}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
