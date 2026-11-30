"use client";
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import { parsePropertyParam } from "@/lib/filters";
import { useSearch } from "@/lib/use-search";
import { firstName, validateEnquiry, validateField, type EnquiryErrors, type EnquiryValues, type RequiredField } from "@/lib/validate";

interface Option {
  slug: string;
  label: string;
  name: string;
  city: string;
}

const EMPTY: EnquiryValues = { name: "", email: "", phone: "", interest: "", property: "", message: "" };
const REQUIRED: RequiredField[] = ["name", "email", "interest"];

/**
 * Front-end-only enquiry form (D-004): validates in the browser, shows a success state and
 * transmits nothing. There is no action, no fetch, and the CSP sets form-action 'none'.
 */
interface FormProps {
  options: Option[];
  interests: [string, string][];
}

export function EnquiryForm(props: FormProps) {
  // ?property=<slug> from a detail page pre-selects the residence; the key remounts the form with that preset.
  const slug = parsePropertyParam(useSearch(), props.options.map((o) => o.slug));
  const preset = props.options.find((o) => o.slug === slug) ?? null;
  return <EnquiryFormInner key={slug || "none"} {...props} preset={preset} />;
}

function initialValues(preset: Option | null): EnquiryValues {
  if (!preset) return EMPTY;
  return { ...EMPTY, property: preset.slug, interest: "buying", message: `I'd like to know more about ${preset.name} in ${preset.city}.` };
}

function EnquiryFormInner({ options, interests, preset }: FormProps & { preset: Option | null }) {
  const [values, setValues] = useState<EnquiryValues>(() => initialValues(preset));
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [summary, setSummary] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [context, setContext] = useState<Option | null>(preset);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    if (status === "sent") successRef.current?.focus();
  }, [status]);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    // Once a field shows an error, clear it as soon as the value becomes valid.
    if (name in errors && !validateField(name as RequiredField, value)) {
      setErrors((er) => {
        const next = { ...er };
        delete next[name as RequiredField];
        return next;
      });
    }
  };

  const onBlur = (field: RequiredField) => {
    if (!values[field]) return;
    const msg = validateField(field, values[field]);
    setErrors((er) => {
      const next = { ...er };
      if (msg) next[field] = msg;
      else delete next[field];
      return next;
    });
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validateEnquiry(values);
    setErrors(found);
    const bad = REQUIRED.filter((f) => found[f]);
    if (bad.length) {
      setSummary(`Please correct ${bad.length} field${bad.length > 1 ? "s" : ""} before sending.`);
      formRef.current?.querySelector<HTMLElement>(`[name="${bad[0]}"]`)?.focus();
      return;
    }
    setSummary("");
    setStatus("sending");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    timer.current = window.setTimeout(() => setStatus("sent"), reduce ? 0 : 750);
  };

  const reset = () => {
    setValues(EMPTY);
    setErrors({});
    setContext(null);
    setStatus("idle");
    window.setTimeout(() => formRef.current?.querySelector<HTMLInputElement>("#name")?.focus(), 0);
  };

  const field = (name: RequiredField, label: string, input: React.ReactNode) => (
    <div className={`field${errors[name] ? " has-error" : ""}`}>
      <label htmlFor={name}>{label}</label>
      {input}
      <p className="error" id={`${name}-err`}>
        <Icon name="alert" size={16} />
        <span>{errors[name]}</span>
      </p>
    </div>
  );

  const aria = (name: RequiredField) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-err` : undefined,
    "aria-required": true,
  });

  if (status === "sent") {
    return (
      <div className="success-panel is-visible" role="status" ref={successRef} tabIndex={-1} data-testid="form-success">
        <span className="tick">
          <Icon name="check" />
        </span>
        <h2 className="h2">Thank you, {firstName(values.name)}.</h2>
        <p className="body-l secondary" style={{ margin: 0 }}>
          An advisor would normally reply within one working day.
        </p>
        <p className="demo-note">This is a portfolio demo, so no message was sent and nothing was stored.</p>
        <div>
          <button className="btn btn-ghost send-another" type="button" onClick={reset}>
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      {context && (
        <p className="small" data-testid="enquiry-context" style={{ margin: "0 0 16px", padding: "14px 18px", background: "#fff", border: "1px solid var(--color-border-default)" }}>
          Enquiring about <strong>{context.name}</strong>
        </p>
      )}
      <form className="form" ref={formRef} noValidate onSubmit={onSubmit} aria-labelledby="form-title" data-testid="enquiry-form">
        <h2 className="h2" id="form-title" style={{ marginBottom: 8 }}>
          Your enquiry
        </h2>
        <div className={`error-summary${summary ? " is-visible" : ""}`} role="alert">
          {summary}
        </div>
        <div className="two">
          {field(
            "name",
            "Full name",
            <input className="input" id="name" name="name" autoComplete="name" value={values.name} onChange={onChange} onBlur={() => onBlur("name")} {...aria("name")} />,
          )}
          {field(
            "email",
            "Email",
            <input className="input" id="email" name="email" type="email" autoComplete="email" value={values.email} onChange={onChange} onBlur={() => onBlur("email")} {...aria("email")} />,
          )}
        </div>
        <div className="two">
          <div className="field">
            <label htmlFor="phone">
              Phone <span className="opt">(optional)</span>
            </label>
            <input className="input" id="phone" name="phone" type="tel" autoComplete="tel" value={values.phone} onChange={onChange} />
          </div>
          {field(
            "interest",
            "I'm interested in",
            <select className="input" id="interest" name="interest" value={values.interest} onChange={onChange} onBlur={() => onBlur("interest")} {...aria("interest")}>
              <option value="">Please choose</option>
              {interests.map(([v, l]) => (
                <option key={v} value={v}>
                  {l}
                </option>
              ))}
            </select>,
          )}
        </div>
        <div className="field">
          <label htmlFor="property">
            Residence <span className="opt">(optional)</span>
          </label>
          <select className="input" id="property" name="property" value={values.property} onChange={onChange}>
            <option value="">No specific residence</option>
            {options.map((o) => (
              <option key={o.slug} value={o.slug}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="message">
            Message <span className="opt">(optional)</span>
          </label>
          <textarea
            className="input"
            id="message"
            name="message"
            value={values.message}
            onChange={onChange}
            placeholder="Tell us about the home you have in mind, your timing, or any questions."
          />
        </div>
        <p className="form-note">
          <Icon name="lock" size={18} />
          Your details are used only to reply to this enquiry. This demo form doesn&rsquo;t send or store anything.
        </p>
        <div>
          <button className={`btn btn-primary${status === "sending" ? " is-loading" : ""}`} type="submit" disabled={status === "sending"}>
            <span className="label">{status === "sending" ? "Sending…" : "Send enquiry"}</span>
            <Icon name="arrow" className="arrow" />
          </button>
        </div>
      </form>
    </>
  );
}
