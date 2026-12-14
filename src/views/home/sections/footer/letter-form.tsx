"use client";

import { useId, useState, type FormEvent } from "react";

type Note = "consent" | "invalid" | "thanks";

/**
 * Pill field. It checks the address and stops. Nothing is sent.
 */
export const LetterForm = ({
  label,
  placeholder,
  submit,
  consent,
  invalid,
  thanks,
}: {
  label: string;
  placeholder: string;
  submit: string;
  consent: string;
  invalid: string;
  thanks: string;
}) => {
  const id = useId();
  const [note, setNote] = useState<Note>("consent");
  const text = note === "invalid" ? invalid : note === "thanks" ? thanks : consent;

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const input = event.currentTarget.elements.namedItem("email");
    if (!(input instanceof HTMLInputElement) || !input.checkValidity()) {
      setNote("invalid");
      if (input instanceof HTMLInputElement) input.focus();
      return;
    }
    setNote("thanks");
    input.value = "";
  };

  return (
    <form id="newsletter" onSubmit={onSubmit} noValidate>
      <p className="m-0 mb-4 font-sans text-body-s">{label}</p>
      <div className="flex max-w-[21.25rem] items-center rounded-full border border-line bg-background py-[0.3125rem] pr-[0.3125rem] pl-[1.125rem] transition-shadow duration-[var(--duration-fast)] ease-entrance focus-within:border-blue/45 focus-within:shadow-[0_0_0_0.25rem_color-mix(in_srgb,var(--blue)_12%,transparent)]">
        <label htmlFor={id} className="sr-only">
          {placeholder}
        </label>
        <input
          id={id}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder={placeholder}
          aria-invalid={note === "invalid"}
          onInput={() => {
            if (note !== "consent") setNote("consent");
          }}
          className="min-w-0 flex-1 bg-transparent py-2.5 pr-2 font-sans text-body-s text-foreground outline-none placeholder:text-muted"
        />
        <button
          type="submit"
          className="focus-ring shrink-0 rounded-full bg-tomato px-5 py-[0.6875rem] font-sans text-body-s font-semibold text-inverse transition-[transform,background-color] duration-[var(--duration-fast)] ease-entrance hover:bg-foreground active:scale-[0.98] motion-reduce:transition-none"
        >
          {submit}
        </button>
      </div>
      <p role="status" className={`mt-4 max-w-[20rem] font-sans text-body-s ${note === "thanks" ? "text-blue" : "text-muted"}`}>
        {text}
      </p>
    </form>
  );
};
