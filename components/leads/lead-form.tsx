"use client";

import {
  useActionState,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { AnimatedSend } from "@/components/ui/animated-icons/convenience-icons";
import { CelebratoryButton } from "@/components/ui/celebratory-button";
import {
  FloatingInput,
  FloatingSelect,
  FloatingTextarea,
} from "@/components/ui/floating-field";
import { FormField, FormMessage } from "@/components/ui/form";
import { LEAD_FORM_COPY, LEAD_SCHEMA_COPY, PROJECT_TYPES } from "@/lib/data/leads";
import { SITE } from "@/lib/data/site";
import { submitLead } from "@/lib/leads/actions";
import type { LeadInput, LeadState } from "@/lib/leads/schema";
import { getTurnstileSiteKey } from "@/lib/leads/turnstile";
import { ANALYTICS_EVENTS, trackEvent } from "@/lib/analytics/events";
import { LeadSuccess } from "./lead-success";
import { LeadVerification } from "./lead-verification";

interface LeadFormProps {
  prefill?: Partial<LeadInput>;
  onSuccess?: () => void;
  onClose?: () => void;
}

const initialState: LeadState = {
  ok: false,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\+?[\d\s().-]+$/;

/**
 * Validates the form data on the client without bundling Zod.
 * Server-side validation still enforces the full Zod leadSchema.
 */
function validateLeadForm(form: HTMLFormElement): Record<string, string[]> {
  const data = new FormData(form);
  const str = (key: string) => String(data.get(key) ?? "").trim();
  const errors: Record<string, string[]> = {};

  const firstName = str("firstName");
  if (firstName.length < 2) errors.firstName = [LEAD_SCHEMA_COPY.firstNameMustBeAtLeast];
  else if (firstName.length > 50) errors.firstName = [LEAD_SCHEMA_COPY.firstNameMustBeLessThan];

  const lastName = str("lastName");
  if (lastName.length < 1) errors.lastName = [LEAD_SCHEMA_COPY.lastNameIsRequired];
  else if (lastName.length > 50) errors.lastName = [LEAD_SCHEMA_COPY.lastNameMustBeLessThan];

  const email = str("email");
  if (!email || email.length > 254 || !EMAIL_PATTERN.test(email)) {
    errors.email = [LEAD_SCHEMA_COPY.pleaseEnterAValidEmailAddress];
  }

  const phone = str("phone");
  const phoneDigits = phone.replace(/\D/g, "").length;
  if (!phone) errors.phone = [LEAD_SCHEMA_COPY.phoneRequired];
  else if (phone.length > 30) errors.phone = [LEAD_SCHEMA_COPY.phoneNumberMustBeAtMost];
  else if (!PHONE_PATTERN.test(phone) || phoneDigits < 7 || phoneDigits > 15) {
    errors.phone = [LEAD_SCHEMA_COPY.invalidPhone];
  }

  const company = str("company");
  if (company.length > 100) errors.company = [LEAD_SCHEMA_COPY.companyNameMustBeAtMost];

  const projectType = str("projectType");
  if (!(PROJECT_TYPES as readonly string[]).includes(projectType)) {
    errors.projectType = [LEAD_SCHEMA_COPY.projectCategoryRequired];
  }

  const description = str("description");
  if (description.length < 10) errors.description = [LEAD_SCHEMA_COPY.pleaseDescribeYourProjectInAt];
  else if (description.length > 2000) errors.description = [LEAD_SCHEMA_COPY.descriptionMustBeLessThan2000];

  const consent = data.get("consent");
  if (consent !== "true" && consent !== "on") {
    errors.consent = [LEAD_SCHEMA_COPY.consentIsRequired];
  }

  return errors;
}

export function LeadForm({ prefill, onSuccess, onClose }: LeadFormProps) {
  const [state, formAction, isPending] = useActionState(submitLead, initialState);
  const [selectedProjectType, setSelectedProjectType] = useState<string>(
    prefill?.projectType || ""
  );
  const formId = useId();
  const fieldId = useCallback((name: string) => `${formId}-lead-${name}`, [formId]);
  const successNotified = useRef(false);
  const formStarted = useRef(false);
  const turnstileSiteKey = getTurnstileSiteKey();
  const [verified, setVerified] = useState(false);
  const [clientErrors, setClientErrors] = useState<Record<string, string[]> | null>(null);
  const [showVerificationError, setShowVerificationError] = useState(false);
  const [mountTime] = useState(() => Date.now());

  // Use client validation errors when present; fall back to server-provided field errors.
  const fieldErrors = clientErrors ?? state.fieldErrors;

  const handleVerification = useCallback((isVerified: boolean) => {
    setVerified(isVerified);
    if (isVerified) setShowVerificationError(false);
  }, []);

  const handleValidationFeedback = (form: HTMLFormElement) => {
    if (clientErrors || state.fieldErrors) {
      setClientErrors(validateLeadForm(form));
    }
  };

  const handleProjectTypeChange = (value: string) => {
    setSelectedProjectType(value);
    if (clientErrors?.projectType || state.fieldErrors?.projectType) {
      setClientErrors((prev) => {
        const next = { ...(prev ?? state.fieldErrors) };
        delete next.projectType;
        return next;
      });
    }
  };

  useEffect(() => {
    if (state.ok && state.accepted && !successNotified.current) {
      successNotified.current = true;
      trackEvent(ANALYTICS_EVENTS.generateLead, {
        form_id: "lead_form",
        form_source: prefill?.source || "contact",
        project_type: selectedProjectType,
      });
      onSuccess?.();
    }
  }, [onSuccess, prefill?.source, selectedProjectType, state.accepted, state.ok]);

  if (state.ok) {
    return <LeadSuccess onClose={onClose} />;
  }

  return (
    <form
      action={formAction}
      noValidate
      onFocusCapture={() => {
        if (formStarted.current) return;
        formStarted.current = true;
        trackEvent(ANALYTICS_EVENTS.formStart, {
          form_id: "lead_form",
          form_source: prefill?.source || "contact",
          page_path: typeof window !== "undefined" ? window.location.pathname : undefined,
        });
      }}
      onInput={(event) => handleValidationFeedback(event.currentTarget)}
      onChange={(event) => handleValidationFeedback(event.currentTarget)}
      onReset={() => {
        setClientErrors(null);
        setShowVerificationError(false);
        setSelectedProjectType(prefill?.projectType || "");
      }}
      onSubmit={(event) => {
        const errors = validateLeadForm(event.currentTarget);
        const hasFieldErrors = Object.keys(errors).length > 0;
        const needsVerification = Boolean(turnstileSiteKey) && !verified;

        setClientErrors(hasFieldErrors ? errors : null);
        setShowVerificationError(needsVerification);

        if (hasFieldErrors || isPending || needsVerification) {
          event.preventDefault();
          if (hasFieldErrors) {
            const firstInvalidField = Object.keys(errors)[0];
            const field = event.currentTarget.elements.namedItem(firstInvalidField);
            if (
              field instanceof HTMLElement &&
              field.tabIndex !== -1 &&
              !(field instanceof HTMLInputElement && field.type === "hidden")
            ) {
              field.focus();
            } else {
              const fallbackTrigger = event.currentTarget.querySelector<HTMLElement>(
                `#${CSS.escape(fieldId("project-type"))} button, [aria-invalid="true"]`
              );
              fallbackTrigger?.focus();
            }
          }
        } else {
          trackEvent(ANALYTICS_EVENTS.contactFormSubmit, {
            form_id: "lead_form",
            form_source: prefill?.source || "contact",
            project_type: selectedProjectType,
          });
        }
      }}
      className="flex flex-col gap-4 text-left font-satoshi"
    >
      {/* Hidden honeypot and anti-spam fields */}
      <div aria-hidden="true" className="hidden">
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
        <input type="hidden" name="t" value={mountTime} suppressHydrationWarning />
        <input type="hidden" name="source" value={prefill?.source || "contact"} />
        {prefill?.blueprintSummary && (
          <input type="hidden" name="blueprintSummary" value={prefill.blueprintSummary} />
        )}
        {prefill?.goal && <input type="hidden" name="goal" value={prefill.goal} />}
        {prefill?.stage && <input type="hidden" name="stage" value={prefill.stage} />}
      </div>

      {/* Global Error Summary */}
      {state.message && !state.ok && (
        <div
          role="alert"
          className="p-4 text-xs rounded-xl bg-destructive/10 text-destructive border border-destructive/20 sm:text-sm"
        >
          <p className="font-semibold">{state.message}</p>
        </div>
      )}

      {/* First Name & Last Name (2-col grid) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormField>
          <FloatingInput
            id={fieldId("first-name")}
            label={LEAD_FORM_COPY.firstNamePlaceholder}
            aria-label={LEAD_FORM_COPY.firstName}
            autoComplete="given-name"
            maxLength={50}
            name="firstName"
            required
            minLength={2}
            defaultValue={prefill?.firstName || ""}
            aria-required="true"
            aria-invalid={Boolean(fieldErrors?.firstName)}
            aria-describedby={fieldErrors?.firstName ? fieldId("first-name-error") : undefined}
          />
          <FormMessage id={fieldId("first-name-error")}>{fieldErrors?.firstName?.[0]}</FormMessage>
        </FormField>

        <FormField>
          <FloatingInput
            id={fieldId("last-name")}
            label={LEAD_FORM_COPY.lastNamePlaceholder}
            aria-label={LEAD_FORM_COPY.lastName}
            autoComplete="family-name"
            maxLength={50}
            name="lastName"
            required
            defaultValue={prefill?.lastName || ""}
            aria-required="true"
            aria-invalid={Boolean(fieldErrors?.lastName)}
            aria-describedby={fieldErrors?.lastName ? fieldId("last-name-error") : undefined}
          />
          <FormMessage id={fieldId("last-name-error")}>{fieldErrors?.lastName?.[0]}</FormMessage>
        </FormField>
      </div>

      {/* Email & Phone (2-col grid) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormField>
          <FloatingInput
            id={fieldId("email")}
            label={LEAD_FORM_COPY.enterYourEmailAddress}
            aria-label={LEAD_FORM_COPY.email}
            autoComplete="email"
            maxLength={254}
            name="email"
            type="email"
            required
            defaultValue={prefill?.email || ""}
            aria-required="true"
            aria-invalid={Boolean(fieldErrors?.email)}
            aria-describedby={fieldErrors?.email ? fieldId("email-error") : undefined}
          />
          <FormMessage id={fieldId("email-error")}>{fieldErrors?.email?.[0]}</FormMessage>
        </FormField>

        <FormField>
          <FloatingInput
            id={fieldId("phone")}
            label={LEAD_FORM_COPY.whatsappOrPhone}
            aria-label={LEAD_FORM_COPY.whatsappPhone}
            autoComplete="tel"
            maxLength={30}
            name="phone"
            type="tel"
            required
            aria-required="true"
            defaultValue={prefill?.phone || ""}
            aria-invalid={Boolean(fieldErrors?.phone)}
            aria-describedby={fieldErrors?.phone ? fieldId("phone-error") : undefined}
          />
          <FormMessage id={fieldId("phone-error")}>{fieldErrors?.phone?.[0]}</FormMessage>
        </FormField>
      </div>

      {/* Project Category & Company (2-col grid) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormField>
          <FloatingSelect
            id={fieldId("project-type")}
            name="projectType"
            label={LEAD_FORM_COPY.selectProjectCategory}
            aria-label={LEAD_FORM_COPY.projectCategory}
            value={selectedProjectType}
            onValueChange={handleProjectTypeChange}
            options={PROJECT_TYPES}
            required
            aria-invalid={Boolean(fieldErrors?.projectType)}
            aria-describedby={fieldErrors?.projectType ? fieldId("project-type-error") : undefined}
          />
          <FormMessage id={fieldId("project-type-error")}>{fieldErrors?.projectType?.[0]}</FormMessage>
        </FormField>

        {/* Company */}
        <FormField>
          <FloatingInput
            id={fieldId("company")}
            label={LEAD_FORM_COPY.companyName}
            aria-label={LEAD_FORM_COPY.companyOptional}
            autoComplete="organization"
            maxLength={100}
            name="company"
            defaultValue={prefill?.company || ""}
            aria-invalid={Boolean(fieldErrors?.company)}
            aria-describedby={fieldErrors?.company ? fieldId("company-error") : undefined}
          />
          <FormMessage id={fieldId("company-error")}>{fieldErrors?.company?.[0]}</FormMessage>
        </FormField>
      </div>

      {/* Description */}
      <FormField>
        <FloatingTextarea
          id={fieldId("description")}
          label={LEAD_FORM_COPY.descriptionPlaceholder}
          aria-label={LEAD_FORM_COPY.projectDescription}
          maxLength={2000}
          name="description"
          required
          minLength={10}
          rows={4}
          defaultValue={prefill?.description || ""}
          aria-required="true"
          aria-invalid={Boolean(fieldErrors?.description)}
          aria-describedby={fieldErrors?.description ? fieldId("description-error") : undefined}
        />
        <FormMessage id={fieldId("description-error")}>{fieldErrors?.description?.[0]}</FormMessage>
      </FormField>

      <FormField>
        <div className="flex items-start gap-3 pt-1">
          <input
            id={fieldId("consent")}
            name="consent"
            type="checkbox"
            required
            value="true"
            aria-invalid={Boolean(fieldErrors?.consent)}
            aria-describedby={fieldErrors?.consent ? fieldId("consent-error") : undefined}
            className="size-4 shrink-0 translate-y-0.5 cursor-pointer accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          />
          <label htmlFor={fieldId("consent")} className="cursor-pointer text-xs leading-relaxed text-muted-foreground sm:text-sm">
            {LEAD_FORM_COPY.consentDescription}{" "}
            <a href="/privacy" className="font-medium text-foreground underline underline-offset-4 hover:text-primary">
              {LEAD_FORM_COPY.privacyPolicy}
            </a>{" "}
            <span aria-hidden="true" className="text-primary">*</span>
          </label>
        </div>
        <FormMessage id={fieldId("consent-error")}>{fieldErrors?.consent?.[0]}</FormMessage>
      </FormField>

      {turnstileSiteKey && (
        <LeadVerification
          key={state.verificationAttempt ?? "initial"}
          siteKey={turnstileSiteKey}
          onVerified={handleVerification}
        />
      )}
      {showVerificationError && (
        <p role="alert" className="text-xs font-medium text-destructive">
          {LEAD_FORM_COPY.completeVerification}
        </p>
      )}

      <div className="pt-2 flex flex-col gap-3">
        <CelebratoryButton
          data-animated-icon-target
          type="submit"
          isPending={isPending}
          disabled={isPending}
          className="w-full"
        >
          {isPending ? (
            <span className="flex items-center gap-2">
              <span className="w-4 h-4 rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground animate-spin" />
              <span>{LEAD_FORM_COPY.sendingScopingRequest}</span>
            </span>
          ) : (
            <>
              <span>{LEAD_FORM_COPY.sendProjectScopingRequest}</span>
              <AnimatedSend size={16} />
            </>
          )}
        </CelebratoryButton>
        <p className="text-xs text-muted-foreground text-center font-normal">
          {SITE.responseTime
            ? LEAD_FORM_COPY.reviewResponse(SITE.responseTime)
            : LEAD_FORM_COPY.reviewDescription}
        </p>
      </div>
    </form>
  );
}
