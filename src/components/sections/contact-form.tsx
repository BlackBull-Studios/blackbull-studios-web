"use client";

import { CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { budgetRanges, contactLimits, projectTypes } from "@/config/contact";
import type { ContactResponseBody, ContactStatus } from "@/lib/contact/handler";
import { validateContact, type ContactData, type FieldErrors } from "@/lib/contact/schema";
import { cn } from "@/lib/utils";

type FieldName = keyof ContactData;
type SubmitState =
  { phase: "idle" } | { phase: "submitting" } | { phase: "done"; status: ContactStatus };

const fieldClass =
  "w-full rounded-xl border bg-bg px-4 py-3.5 text-base text-text placeholder:text-muted/70 transition-colors duration-200 outline-none focus-visible:outline-none focus:border-accent focus:ring-4 focus:ring-accent/20";

function readForm(form: HTMLFormElement): Record<string, string> {
  const data = new FormData(form);
  const values: Record<string, string> = {};
  data.forEach((value, key) => {
    if (typeof value === "string") values[key] = value;
  });
  return values;
}

interface FieldProps {
  name: FieldName;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  requiredLabel: string;
  className?: string;
  children: (props: {
    id: string;
    name: FieldName;
    "aria-invalid": boolean;
    "aria-describedby"?: string;
    className: string;
  }) => ReactNode;
}

function Field({
  name,
  label,
  hint,
  error,
  required,
  requiredLabel,
  className,
  children,
}: FieldProps) {
  const id = `contact-${name}`;
  const errorId = `${id}-error`;
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label
        htmlFor={id}
        className="flex items-baseline justify-between text-sm font-medium text-text"
      >
        <span>
          {label}
          {required && (
            <span className="text-accent-2" aria-hidden="true">
              {" "}
              *
            </span>
          )}
          {required && <span className="sr-only"> ({requiredLabel})</span>}
        </span>
        {hint && <span className="text-xs font-normal text-muted">{hint}</span>}
      </label>
      {children({
        id,
        name,
        "aria-invalid": Boolean(error),
        "aria-describedby": error ? errorId : undefined,
        className: cn(
          fieldClass,
          error ? "border-red-400/80" : "border-line-strong hover:border-muted/60",
        ),
      })}
      {error && (
        <p id={errorId} className="flex items-center gap-1.5 text-sm text-red-300">
          <CircleAlert className="size-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const t = useTranslations("Contact");
  const locale = useLocale();
  const formId = useId();
  const startedAt = useRef<number>(0);
  const statusRef = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [state, setState] = useState<SubmitState>({ phase: "idle" });

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const errorText = (field: FieldName) => {
    const key = errors[field];
    return key ? t(`errors.${key}`) : undefined;
  };

  const focusFirstError = (form: HTMLFormElement, fieldErrors: FieldErrors) => {
    const first = (Object.keys(fieldErrors) as FieldName[])[0];
    if (first) form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state.phase === "submitting") return;
    const form = event.currentTarget;
    const values = readForm(form);

    const validation = validateContact(values);
    if (!validation.success) {
      setErrors(validation.errors);
      setState({ phase: "idle" });
      focusFirstError(form, validation.errors);
      return;
    }
    setErrors({});
    setState({ phase: "submitting" });

    let status: ContactStatus = "error";
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...validation.data,
          website: values.website ?? "",
          startedAt: startedAt.current,
          locale,
        }),
      });
      const body = (await response
        .json()
        .catch(() => ({ status: "error" }))) as ContactResponseBody;
      status = body.status;
      if (body.status === "invalid" && body.errors) {
        setErrors(body.errors);
        focusFirstError(form, body.errors);
      }
    } catch {
      status = "error";
    }

    if (status === "success") form.reset();
    setState({ phase: "done", status });
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  const submitting = state.phase === "submitting";
  const doneStatus = state.phase === "done" ? state.status : null;
  const statusMessage =
    doneStatus === null
      ? null
      : doneStatus === "invalid"
        ? t("errors.invalid")
        : t(`status.${doneStatus}`);

  return (
    <form
      noValidate
      aria-label={t("form.label")}
      aria-describedby={`${formId}-note`}
      onSubmit={onSubmit}
      className="relative grid gap-6 rounded-3xl border border-line bg-surface/60 p-6 sm:grid-cols-2 sm:p-10"
    >
      <Field
        name="name"
        label={t("form.name")}
        required
        requiredLabel={t("form.required")}
        error={errorText("name")}
      >
        {(props) => (
          <input
            {...props}
            type="text"
            autoComplete="name"
            maxLength={contactLimits.name.max}
            required
          />
        )}
      </Field>
      <Field
        name="company"
        label={t("form.company")}
        hint={t("form.companyHint")}
        requiredLabel={t("form.required")}
        error={errorText("company")}
      >
        {(props) => (
          <input
            {...props}
            type="text"
            autoComplete="organization"
            maxLength={contactLimits.company.max}
          />
        )}
      </Field>
      <Field
        name="email"
        label={t("form.email")}
        required
        requiredLabel={t("form.required")}
        error={errorText("email")}
        className="sm:col-span-2"
      >
        {(props) => (
          <input
            {...props}
            type="email"
            autoComplete="email"
            inputMode="email"
            maxLength={contactLimits.email.max}
            required
          />
        )}
      </Field>
      <Field
        name="projectType"
        label={t("form.projectType")}
        required
        requiredLabel={t("form.required")}
        error={errorText("projectType")}
      >
        {(props) => (
          <select
            {...props}
            defaultValue=""
            required
            className={cn(
              props.className,
              "bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 fill=%22none%22 stroke=%22%23A1A1AA%22 stroke-width=%221.5%22><path d=%22m4 6 4 4 4-4%22/></svg>')] appearance-none bg-[position:right_1rem_center] bg-no-repeat pr-10",
            )}
          >
            <option value="" disabled>
              {t("form.projectTypePlaceholder")}
            </option>
            {projectTypes.map((type) => (
              <option key={type} value={type}>
                {t(`projectTypes.${type}`)}
              </option>
            ))}
          </select>
        )}
      </Field>
      <Field
        name="budget"
        label={t("form.budget")}
        hint={t("form.budgetHint")}
        requiredLabel={t("form.required")}
        error={errorText("budget")}
      >
        {(props) => (
          <select
            {...props}
            defaultValue=""
            className={cn(
              props.className,
              "bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 fill=%22none%22 stroke=%22%23A1A1AA%22 stroke-width=%221.5%22><path d=%22m4 6 4 4 4-4%22/></svg>')] appearance-none bg-[position:right_1rem_center] bg-no-repeat pr-10",
            )}
          >
            <option value="">—</option>
            {budgetRanges.map((range) => (
              <option key={range} value={range}>
                {t(`budgets.${range}`)}
              </option>
            ))}
          </select>
        )}
      </Field>
      <Field
        name="message"
        label={t("form.message")}
        required
        requiredLabel={t("form.required")}
        error={errorText("message")}
        className="sm:col-span-2"
      >
        {(props) => (
          <textarea
            {...props}
            rows={6}
            required
            maxLength={contactLimits.message.max}
            placeholder={t("form.messagePlaceholder")}
            className={cn(props.className, "resize-y")}
          />
        )}
      </Field>

      {/* Honeypot: visually hidden and skipped by keyboard and assistive tech. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${formId}-website`}>{t("form.honeypot")}</label>
        <input
          id={`${formId}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="flex flex-col gap-5 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p id={`${formId}-note`} className="text-sm text-muted">
          {t("form.privacyNote")}
        </p>
        <button
          type="submit"
          disabled={submitting}
          aria-disabled={submitting}
          className="group inline-flex h-13 items-center justify-center gap-2 rounded-full bg-text px-7 font-medium text-bg transition-[background-color,transform] duration-300 hover:bg-white active:scale-[0.98] disabled:cursor-progress disabled:opacity-70"
        >
          {submitting && <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />}
          {submitting ? t("form.submitting") : t("form.submit")}
        </button>
      </div>

      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className="outline-none empty:hidden sm:col-span-2"
      >
        {statusMessage && (
          <p
            data-status={doneStatus}
            className={cn(
              "flex items-start gap-3 rounded-2xl border px-5 py-4 text-sm leading-relaxed",
              doneStatus === "success"
                ? "border-accent-2/40 bg-accent-2/10 text-text"
                : "border-amber-300/30 bg-amber-300/[0.07] text-text",
            )}
          >
            {doneStatus === "success" ? (
              <CircleCheck className="mt-0.5 size-4 shrink-0 text-accent-2" aria-hidden="true" />
            ) : (
              <CircleAlert className="mt-0.5 size-4 shrink-0 text-amber-300" aria-hidden="true" />
            )}
            {statusMessage}
          </p>
        )}
      </div>
    </form>
  );
}
