"use server";

import { LEAD_ACTIONS_COPY } from "@/lib/data/leads";

import { after } from "next/server";
import { sendCustomerAcknowledgement, sendTeamEnquiry } from "./notifications";
import { leadSchema, type LeadState } from "./schema";
import { verifyLeadChallenge } from "./security";
import { randomUUID } from "node:crypto";

export async function submitLead(
  _prevState: LeadState,
  formData: FormData
): Promise<LeadState> {
  const result = await captureLead(formData);
  // Turnstile tokens are single-use. Remount the widget after every failed attempt.
  return result.ok ? result : { ...result, verificationAttempt: randomUUID() };
}

async function captureLead(formData: FormData): Promise<LeadState> {
  const website = formData.get("website");
  if (typeof website === "string" && website.trim()) return { ok: true };
  const rawData: Record<string, unknown> = {
    firstName: formData.get("firstName"),
    lastName: formData.get("lastName"),
    email: formData.get("email"),
    phone: formData.get("phone") ?? "",
    company: formData.get("company") || undefined,
    projectType: formData.get("projectType") || undefined,
    goal: formData.get("goal") || undefined,
    stage: formData.get("stage") || undefined,
    description: formData.get("description"),
    source: formData.get("source"),
    blueprintSummary: formData.get("blueprintSummary") || undefined,
    website: formData.get("website") || undefined,
    t: formData.get("t"),
    consent: formData.get("consent") === "true" || formData.get("consent") === "on",
  };

  const parsed = leadSchema.safeParse(rawData);

  if (!parsed.success) {
    const fieldErrors: Record<string, string[]> = {};
    for (const [field, errors] of Object.entries(parsed.error.flatten().fieldErrors)) {
      if (errors) {
        fieldErrors[field] = errors;
      }
    }
    return {
      ok: false,
      message: LEAD_ACTIONS_COPY.pleaseCorrectTheHighlightedErrors,
      fieldErrors,
    };
  }

  const data = parsed.data;

  // Timing is a supplemental heuristic, not proof that the submitter is human.
  const elapsed = Date.now() - data.t;
  if (elapsed < 2000) {
    return { ok: false, message: LEAD_ACTIONS_COPY.submittedTooQuickly };
  }

  const verification = await verifyLeadChallenge(formData.get("cf-turnstile-response"));
  if (verification !== "valid") {
    return {
      ok: false,
      message: verification === "invalid"
        ? LEAD_ACTIONS_COPY.verificationRequired
        : LEAD_ACTIONS_COPY.verificationUnavailable,
    };
  }

  try {
    const lead = {
      id: randomUUID(),
      name: `${data.firstName} ${data.lastName}`,
      email: data.email,
      phone: data.phone,
      company: data.company || null,
      project_type: data.projectType,
      goal: data.goal || null,
      stage: data.stage || null,
      description: data.description,
      source: data.source,
      blueprint_summary: data.blueprintSummary || null,
    };

    await sendTeamEnquiry(lead);

    try {
      after(async () => {
        try {
          await sendCustomerAcknowledgement(lead);
        } catch {
          console.error("[Lead notifications] Customer acknowledgement was not accepted.");
        }
      });
    } catch {
      try {
        await sendCustomerAcknowledgement(lead);
      } catch {
        console.error("[Lead notifications] Customer acknowledgement was not accepted.");
      }
    }

    return { ok: true, accepted: true };
  } catch (error) {
    console.error("[Lead delivery] Submission failed:", {
      name: error instanceof Error ? error.name : "UnknownError",
    });
    return {
      ok: false,
      message: LEAD_ACTIONS_COPY.failedToSendYourSubmission,
    };
  }
}
