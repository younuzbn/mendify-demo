"use client";

// 📖 Docs: obsidian/frontend/components/common.md → "Form fields"

import { useId, type ReactNode } from "react";

/**
 * The form pieces the sign-in and booking pages share: a labelled field with
 * a hint and an error, the input look, a checkbox row and a radio card. The
 * home's language: paper on surface, hairline borders, purple when chosen.
 * Hover and focus are token-timed colour changes (the CSS-transition exception).
 * `inside` fields are underlined (no box): label and errors sit on the top line.
 */
const EASE = "duration-[var(--duration-fast)] ease-entrance";

export const inputClass = `focus-ring w-full rounded-xl border border-line bg-background px-3.5 py-2.5 font-sans text-body-s text-foreground placeholder:text-muted transition-colors ${EASE} hover:border-foreground aria-[invalid=true]:border-alert`;

export const selectClass = `${inputClass} appearance-none pr-10`;

/**
 * The same field with its name inside the box (small, top-left) instead of
 * above it — one row shorter per field, for forms that must fit a short
 * screen. Pair with `<Field inside>`.
 */
export const insideInputClass = `w-full rounded-none border-0 border-b border-line bg-transparent px-0 pt-[1.375rem] pb-1.5 font-sans text-body-s text-foreground placeholder:text-muted outline-none transition-colors ${EASE} hover:border-foreground focus:border-tomato aria-[invalid=true]:border-alert`;
export const insideSelectClass = `${insideInputClass} appearance-none pr-8`;

interface FieldProps {
  label: ReactNode;
  hint?: ReactNode;
  error?: string | null;
  className?: string;
  /** The label sits inside the box (use `insideInputClass` / `insideSelectClass`). */
  inside?: boolean;
  /** Gets the input's id and the id list for `aria-describedby`. */
  children: (id: string, describedBy: string | undefined) => ReactNode;
}

export const Field = ({
  label,
  hint,
  error,
  inside = false,
  className = "",
  children,
}: FieldProps) => {
  const id = useId();
  const hintId = hint ? `${id}-hint` : "";
  const errorId = error ? `${id}-error` : "";
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;
  return (
    <div className={`flex min-w-0 flex-col gap-1.5 ${className}`}>
      {inside ? (
        <span className="relative block">
          {children(id, describedBy)}
          {/* An error takes the label's place in the box (no extra height); the label stays for screen readers. */}
          <label
            htmlFor={id}
            className={`pointer-events-none absolute top-1.5 left-0 max-w-[calc(100%-2rem)] truncate font-sans text-label font-medium text-muted ${error ? "sr-only" : ""}`}
          >
            {label}
          </label>
          {error && (
            <span
              id={errorId}
              role="alert"
              className="pointer-events-none absolute top-1.5 left-0 max-w-[calc(100%-2rem)] truncate font-sans text-label font-medium text-alert"
            >
              {error}
            </span>
          )}
        </span>
      ) : (
        <>
          <label
            htmlFor={id}
            className="font-sans text-body-s font-medium text-foreground"
          >
            {label}
          </label>
          {children(id, describedBy)}
        </>
      )}
      {hint && (
        <p id={hintId} className="font-sans text-body-s text-muted">
          {hint}
        </p>
      )}
      {error && !inside && <FormError id={errorId}>{error}</FormError>}
    </div>
  );
};

export const FormError = ({
  id,
  small = false,
  children,
}: {
  id?: string;
  /** Label-size text, under compact (`inside`) fields. */
  small?: boolean;
  children: ReactNode;
}) => (
  <p
    id={id}
    role="alert"
    className={`font-sans font-medium text-alert ${small ? "text-label" : "text-body-s"}`}
  >
    {children}
  </p>
);

/** A select with the site's chevron. */
/** `edge`: for an underlined field with no side padding. */
export const SelectChevron = ({ edge = false }: { edge?: boolean }) => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden
    focusable="false"
    className={`pointer-events-none absolute size-4 text-muted ${edge ? "right-0 bottom-2.5" : "top-1/2 right-4 -translate-y-1/2"}`}
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
);

interface CheckProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  children: ReactNode;
  invalid?: boolean;
}

export const Check = ({
  checked,
  onChange,
  children,
  invalid = false,
}: CheckProps) => (
  <label
    className={`flex cursor-pointer items-start gap-3 font-sans text-body-s ${invalid ? "text-alert" : "text-foreground"}`}
  >
    <input
      type="checkbox"
      checked={checked}
      aria-invalid={invalid || undefined}
      onChange={(e) => onChange(e.target.checked)}
      className="focus-ring mt-0.5 size-[1.125rem] shrink-0 cursor-pointer rounded accent-tomato"
    />
    <span>{children}</span>
  </label>
);

interface ChoiceProps {
  name: string;
  checked: boolean;
  onChange: () => void;
  title: ReactNode;
  note?: ReactNode;
  /** Right-hand detail: a price, a saving. */
  aside?: ReactNode;
  className?: string;
}

/** A radio as a card: the whole card is the target, purple border and dot when chosen. */
export const Choice = ({
  name,
  checked,
  onChange,
  title,
  note,
  aside,
  className = "",
}: ChoiceProps) => (
  <label
    className={`group flex cursor-pointer items-start gap-3 rounded-xl border bg-background px-3.5 py-3 transition-colors ${EASE} has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-focus-ring ${
      checked
        ? "border-tomato ring-1 ring-tomato ring-inset"
        : "border-line hover:border-foreground"
    } ${className}`}
  >
    <input
      type="radio"
      name={name}
      checked={checked}
      onChange={onChange}
      className="sr-only"
    />
    <span
      aria-hidden
      className={`mt-0.5 grid size-[1.125rem] shrink-0 place-items-center rounded-full border transition-colors ${EASE} ${
        checked ? "border-tomato" : "border-line group-hover:border-foreground"
      }`}
    >
      <span
        className={`size-2 rounded-full bg-tomato transition-opacity ${EASE} ${checked ? "opacity-100" : "opacity-0"}`}
      />
    </span>
    <span className="flex min-w-0 flex-1 flex-col gap-0.5">
      <span className="font-sans text-body-s font-semibold text-foreground">
        {title}
      </span>
      {note && <span className="font-sans text-label text-muted">{note}</span>}
    </span>
    {aside && (
      <span className="shrink-0 text-right font-sans text-body-s text-foreground">
        {aside}
      </span>
    )}
  </label>
);
