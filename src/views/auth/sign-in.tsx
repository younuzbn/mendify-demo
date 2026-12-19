"use client";

// 📖 Docs: obsidian/frontend/booking.md → "Sign in"

import { animated, useSpring } from "@react-spring/web";
import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent, type ReactNode } from "react";

import { Check, Field, FormError, SelectChevron, inputClass, selectClass } from "@/components/ui/form";
import { CtaArrow, ctaClass } from "@/components/ui/cta";
import { COUNTRY_CODES, DEMO_OTP, authData } from "@/data/mocks/auth";
import { safeRedirect, useSession, useSessionReady, type DemoUser } from "@/hooks/use-session";

const EASE = "duration-[var(--duration-fast)] ease-entrance";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
type Tab = "phone" | "email";
type Stage =
  | { kind: "start" }
  | { kind: "otp"; code: string; number: string }
  | { kind: "profile"; pending: Omit<DemoUser, "name" | "updates">; name: string };

/** Where to go once signed in: `?redirect=` (same-site only) or the directory. */
const target = () => safeRedirect(new URLSearchParams(window.location.search).get("redirect"), authData.after);

/** Each stage rises in when it mounts (keyed by the caller). */
const StageIn = ({ children }: { children: ReactNode }) => {
  const style = useSpring({ from: { opacity: 0, y: 14 }, to: { opacity: 1, y: 0 }, config: { tension: 260, friction: 26 } });
  return <animated.div style={style}>{children}</animated.div>;
};

/**
 * The sign-in card. WhatsApp (a 6-digit code), email and password, or
 * Google; then, for a first visit, a name and the two policies. ⚠️ Demo:
 * the code is `DEMO_OTP`, any email/password pass, Google is a stand-in
 * sheet — see `use-session.ts`.
 */
export const SignIn = () => {
  const router = useRouter();
  const ready = useSessionReady();
  const user = useSession((s) => s.user);
  const known = useSession((s) => s.known);
  const signIn = useSession((s) => s.signIn);
  const signOut = useSession((s) => s.signOut);

  const [tab, setTab] = useState<Tab>("phone");
  const [stage, setStage] = useState<Stage>({ kind: "start" });

  const finish = (pending: Omit<DemoUser, "name" | "updates">, name?: string) => {
    const remembered = known[pending.contact];
    if (remembered) {
      signIn({ ...pending, name: remembered, updates: false });
      router.push(target());
      return;
    }
    setStage({ kind: "profile", pending, name: name ?? "" });
  };

  if (ready && user && stage.kind === "start") {
    return (
      <StageIn>
        <h1 className="font-sans text-h2 font-semibold text-foreground">{authData.signedIn.title(user.name)}</h1>
        <p className="mt-3 font-sans text-body-m text-muted">{user.contact}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" className={ctaClass("primary")} onClick={() => router.push(target())}>
            {authData.signedIn.go}
            <CtaArrow />
          </button>
          <button type="button" className={ctaClass("secondary")} onClick={signOut}>
            {authData.signedIn.out}
          </button>
        </div>
      </StageIn>
    );
  }

  if (stage.kind === "otp") {
    return (
      <StageIn key="otp">
        <Otp
          to={`${stage.code} ${stage.number}`}
          onBack={() => setStage({ kind: "start" })}
          onDone={() =>
            finish({
              method: "phone",
              contact: `${stage.code} ${stage.number}`,
              phone: { code: stage.code, number: stage.number },
            })
          }
        />
      </StageIn>
    );
  }

  if (stage.kind === "profile") {
    return (
      <StageIn key="profile">
        <Profile
          initialName={stage.name}
          onBack={() => setStage({ kind: "start" })}
          onSave={(name, updates) => {
            signIn({ ...stage.pending, name, updates });
            router.push(target());
          }}
        />
      </StageIn>
    );
  }

  return (
    <StageIn key="start">
      <h1 className="font-sans text-h2 font-semibold tracking-tight text-foreground">{authData.title}</h1>
      <p className="mt-3 font-sans text-body-l text-muted">{authData.lead}</p>

      <Tabs tab={tab} onChange={setTab} />

      <div className="mt-6">
        {tab === "phone" ? (
          <PhoneForm onSent={(code, number) => setStage({ kind: "otp", code, number })} />
        ) : (
          <EmailForm onDone={(email) => finish({ method: "email", contact: email, email })} />
        )}
      </div>

      <div className="my-6 flex items-center gap-4" aria-hidden>
        <span className="h-px flex-1 bg-line" />
        <span className="font-mono text-label text-muted uppercase">{authData.or}</span>
        <span className="h-px flex-1 bg-line" />
      </div>

      <Google onDone={(email, name) => finish({ method: "google", contact: email, email }, name)} />

      <p className="mt-8 font-sans text-body-s text-muted">{authData.newHere}</p>
    </StageIn>
  );
};

/** WhatsApp / Email, with a paper pill that springs under the chosen one. */
const Tabs = ({ tab, onChange }: { tab: Tab; onChange: (t: Tab) => void }) => {
  const { x } = useSpring({ x: tab === "phone" ? 0 : 100, config: { tension: 380, friction: 32 } });
  const items: [Tab, string][] = [
    ["phone", authData.tabs.phone],
    ["email", authData.tabs.email],
  ];
  return (
    <div role="radiogroup" aria-label={authData.tabs.label} className="relative mt-8 grid grid-cols-2 rounded-full bg-surface p-1">
      <animated.span
        aria-hidden
        className="absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-background shadow-lift"
        style={{ transform: x.to((v) => `translateX(${v}%)`) }}
      />
      {items.map(([id, label]) => (
        <button
          key={id}
          type="button"
          role="radio"
          aria-checked={tab === id}
          onClick={() => onChange(id)}
          className={`focus-ring relative rounded-full py-2.5 font-sans text-body-m font-semibold transition-colors ${EASE} ${
            tab === id ? "text-foreground" : "text-muted hover:text-foreground"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
};

const PhoneForm = ({ onSent }: { onSent: (code: string, number: string) => void }) => {
  const [code, setCode] = useState<string>(COUNTRY_CODES[0].code);
  const [number, setNumber] = useState("");
  const [error, setError] = useState<string | null>(null);
  const digits = COUNTRY_CODES.find((c) => c.code === code)?.digits ?? 10;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const clean = number.replace(/\D/g, "");
    if (clean.length !== digits) return setError(authData.phone.invalid(digits));
    onSent(code, clean);
  };

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-5">
      <div className="grid grid-cols-[8.5rem_minmax(0,1fr)] gap-3">
        <Field label={authData.phone.country}>
          {(id) => (
            <span className="relative">
              <select id={id} value={code} onChange={(e) => setCode(e.target.value)} className={selectClass} autoComplete="tel-country-code">
                {COUNTRY_CODES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.label}
                  </option>
                ))}
              </select>
              <SelectChevron />
            </span>
          )}
        </Field>
        <Field label={authData.phone.number} error={error}>
          {(id, describedBy) => (
            <input
              id={id}
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              placeholder={authData.phone.placeholder}
              value={number}
              aria-invalid={!!error}
              aria-describedby={describedBy}
              onChange={(e) => {
                setNumber(e.target.value);
                setError(null);
              }}
              className={inputClass}
            />
          )}
        </Field>
      </div>
      <button type="submit" className={`${ctaClass("primary")} w-full py-3.5`}>
        <WhatsAppGlyph />
        {authData.phone.send}
      </button>
    </form>
  );
};

/** Six boxes drawn over one real input, so paste, autofill and screen readers just work. */
const Otp = ({ to, onBack, onDone }: { to: string; onBack: () => void; onDone: () => void }) => {
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [resent, setResent] = useState(false);
  const [focused, setFocused] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const [shake, api] = useSpring(() => ({ x: 0 }));

  const check = (code: string) => {
    if (code === DEMO_OTP) return onDone();
    // A wrong code empties the boxes so the next try starts clean; the error stays until they type.
    setValue("");
    input.current?.focus();
    setError(authData.otp.wrong);
    api.start({ from: { x: 0 }, to: [{ x: -8 }, { x: 8 }, { x: -5 }, { x: 5 }, { x: 0 }], config: { tension: 900, friction: 18 } });
  };

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        check(value);
      }}
    >
      <h1 className="font-sans text-h2 font-semibold text-foreground">{authData.otp.title}</h1>
      <p className="mt-3 font-sans text-body-m text-muted">{authData.otp.sent(to)}</p>

      <label htmlFor="otp" className="sr-only">
        {authData.otp.label}
      </label>
      <animated.div className="relative mt-8" style={{ transform: shake.x.to((v) => `translateX(${v}px)`) }}>
        <input
          ref={input}
          id="otp"
          autoFocus
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={6}
          value={value}
          aria-invalid={!!error}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => {
            const v = e.target.value.replace(/\D/g, "").slice(0, 6);
            setValue(v);
            setError(null);
            if (v.length === 6) check(v);
          }}
          className="absolute inset-0 z-10 w-full cursor-text opacity-0"
        />
        <div aria-hidden className="grid grid-cols-6 gap-2 md:gap-3">
          {Array.from({ length: 6 }, (_, i) => {
            const active = focused && i === Math.min(value.length, 5);
            return (
              <span
                key={i}
                className={`grid aspect-[4/5] place-items-center rounded-2xl border bg-background font-sans text-h3 font-semibold text-foreground transition-colors ${EASE} ${
                  error ? "border-alert" : active ? "border-tomato ring-1 ring-tomato" : value[i] ? "border-foreground" : "border-line"
                }`}
              >
                {value[i] ?? ""}
              </span>
            );
          })}
        </div>
      </animated.div>
      {error && (
        <div className="mt-3">
          <FormError>{error}</FormError>
        </div>
      )}

      <button type="submit" className={`${ctaClass("primary")} mt-6 w-full py-3.5`}>
        {authData.otp.verify}
      </button>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <button type="button" onClick={onBack} className={ctaClass("link")}>
          {authData.otp.change}
        </button>
        <button
          type="button"
          onClick={() => {
            setResent(true);
            setValue("");
            input.current?.focus();
          }}
          className={ctaClass("link")}
        >
          {authData.otp.resend}
        </button>
      </div>
      {resent && (
        <p role="status" className="mt-3 font-sans text-body-s text-ok">
          {authData.otp.resent}
        </p>
      )}
    </form>
  );
};

const EmailForm = ({ onDone }: { onDone: (email: string) => void }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next = {
      email: EMAIL.test(email.trim()) ? undefined : authData.email.invalid,
      password: password ? undefined : authData.email.empty,
    };
    setErrors(next);
    if (!next.email && !next.password) onDone(email.trim().toLowerCase());
  };

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-5">
      <Field label={authData.email.email} error={errors.email}>
        {(id, describedBy) => (
          <input
            id={id}
            type="email"
            autoComplete="email"
            placeholder={authData.email.emailPlaceholder}
            value={email}
            aria-invalid={!!errors.email}
            aria-describedby={describedBy}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
          />
        )}
      </Field>
      <Field label={authData.email.password} error={errors.password} hint={authData.email.demo}>
        {(id, describedBy) => (
          <span className="relative">
            <input
              id={id}
              type={show ? "text" : "password"}
              autoComplete="current-password"
              value={password}
              aria-invalid={!!errors.password}
              aria-describedby={describedBy}
              onChange={(e) => setPassword(e.target.value)}
              className={`${inputClass} pr-20`}
            />
            <button
              type="button"
              onClick={() => setShow((v) => !v)}
              aria-pressed={show}
              className="focus-ring absolute top-1/2 right-3 -translate-y-1/2 rounded-full px-2 py-1 font-sans text-body-s font-semibold text-tomato"
            >
              {show ? authData.email.hide : authData.email.show}
            </button>
          </span>
        )}
      </Field>
      <button type="submit" className={`${ctaClass("primary")} w-full py-3.5`}>
        {authData.email.submit}
        <CtaArrow />
      </button>
    </form>
  );
};

/** "Continue with Google": a stand-in account sheet (native <dialog>). ⚠️ Demo — Google is not contacted. */
const Google = ({ onDone }: { onDone: (email: string, name: string) => void }) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const S = authData.googleSheet;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const value = email.trim().toLowerCase();
    if (!EMAIL.test(value)) return setError(authData.email.invalid);
    dialog.current?.close();
    const local = value.split("@")[0].replace(/[._-]+/g, " ").replace(/\d+/g, "").trim();
    onDone(value, local.replace(/\b\w/g, (c) => c.toUpperCase()));
  };

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        className={`${ctaClass("secondary")} w-full py-3.5`}
      >
        <GoogleGlyph />
        {authData.google}
      </button>
      <dialog
        ref={dialog}
        aria-labelledby="google-title"
        className="m-auto w-[min(26rem,calc(100vw-2rem))] rounded-card border border-line bg-background p-0 text-foreground shadow-lift backdrop:bg-foreground/50 backdrop:backdrop-blur-[4px]"
      >
        <form onSubmit={submit} noValidate className="flex flex-col gap-5 p-6 md:p-8">
          <div className="flex flex-col items-center gap-3 text-center">
            <GoogleGlyph large />
            <h2 id="google-title" className="font-sans text-body-l font-semibold">
              {S.title}
            </h2>
            <p className="font-sans text-body-s text-muted">{S.lead}</p>
          </div>
          <Field label={S.email} error={error} hint={S.demo}>
            {(id, describedBy) => (
              <input
                id={id}
                type="email"
                autoComplete="email"
                placeholder={S.placeholder}
                value={email}
                aria-invalid={!!error}
                aria-describedby={describedBy}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError(null);
                }}
                className={inputClass}
              />
            )}
          </Field>
          <div className="flex justify-end gap-3">
            <button type="button" className={ctaClass("secondary")} onClick={() => dialog.current?.close()}>
              {S.cancel}
            </button>
            <button type="submit" className={ctaClass("primary")}>
              {S.go}
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
};

const Profile = ({
  initialName,
  onBack,
  onSave,
}: {
  initialName: string;
  onBack: () => void;
  onSave: (name: string, updates: boolean) => void;
}) => {
  const P = authData.profile;
  const [name, setName] = useState(initialName);
  const [privacy, setPrivacy] = useState(false);
  const [terms, setTerms] = useState(false);
  const [updates, setUpdates] = useState(false);
  const [error, setError] = useState<{ name?: string; agree?: string }>({});

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next = { name: name.trim() ? undefined : P.needName, agree: privacy && terms ? undefined : P.needAgree };
    setError(next);
    if (!next.name && !next.agree) onSave(name.trim(), updates);
  };

  const policy = (l: { label: string; href: string }) => (
    <a href={l.href} target="_blank" rel="noopener noreferrer" className="focus-ring rounded-sm font-semibold text-tomato underline underline-offset-2">
      {l.label}
    </a>
  );

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-5">
      <div>
        <h1 className="font-sans text-h2 font-semibold text-foreground">{P.title}</h1>
        <p className="mt-3 font-sans text-body-m text-muted">{P.lead}</p>
      </div>
      <Field label={P.name} error={error.name}>
        {(id, describedBy) => (
          <input
            id={id}
            autoFocus
            autoComplete="name"
            placeholder={P.placeholder}
            value={name}
            aria-invalid={!!error.name}
            aria-describedby={describedBy}
            onChange={(e) => setName(e.target.value)}
            className={inputClass}
          />
        )}
      </Field>
      <div className="flex flex-col gap-3">
        <Check checked={privacy} onChange={setPrivacy} invalid={!!error.agree && !privacy}>
          {P.agree} {policy(P.privacy)}
        </Check>
        <Check checked={terms} onChange={setTerms} invalid={!!error.agree && !terms}>
          {P.agree} {policy(P.terms)}
        </Check>
        <Check checked={updates} onChange={setUpdates}>
          {P.updates} <span className="text-muted">{P.optional}</span>
        </Check>
        {error.agree && <FormError>{error.agree}</FormError>}
      </div>
      <p className="font-sans text-body-s text-muted">{P.note}</p>
      <button type="submit" className={`${ctaClass("primary")} w-full py-3.5`}>
        {P.save}
        <CtaArrow />
      </button>
      <button type="button" onClick={onBack} className={`${ctaClass("link")} self-center`}>
        {P.back}
      </button>
    </form>
  );
};

const WhatsAppGlyph = () => (
  <svg viewBox="0 0 24 24" aria-hidden focusable="false" className="size-5 shrink-0" fill="currentColor">
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3Z" />
  </svg>
);

/** Google's "G", in its own colours (brand mark, not theme colours). */
const GoogleGlyph = ({ large = false }: { large?: boolean }) => (
  <svg viewBox="0 0 48 48" aria-hidden focusable="false" className={large ? "size-10" : "size-5 shrink-0"}>
    <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36a12 12 0 1 1 7.9-21l5.7-5.7A20 20 0 1 0 44 24c0-1.2-.1-2.4-.4-3.5Z" />
    <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8A12 12 0 0 1 31.9 15l5.7-5.7A20 20 0 0 0 6.3 14.7Z" />
    <path fill="#4CAF50" d="M24 44a20 20 0 0 0 13.4-5.2l-6.2-5.2A12 12 0 0 1 12.7 28l-6.5 5A20 20 0 0 0 24 44Z" />
    <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3a12 12 0 0 1-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.2-.1-2.4-.4-3.5Z" />
  </svg>
);
