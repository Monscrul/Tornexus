"use client";
import { useState, useEffect, useRef, FormEvent } from "react";
import { ArrowUpRight, LoaderCircle } from "lucide-react";
import { interests, methods, sizes, schema } from "../lib/schema";
export default function Inquiry() {
  const form = useRef<HTMLFormElement>(null);
  const [state, set] = useState(""),
    [errors, mark] = useState<string[]>([]);
  useEffect(() => {
    function select(e: MouseEvent) {
      const service = (e.target as Element).closest<HTMLElement>(
        "[data-service]",
      )?.dataset.service;
      if (service && form.current) {
        form.current.querySelector<HTMLSelectElement>("[name=service]")!.value =
          service;
        mark((keys) => keys.filter((key) => key !== "service"));
        set("");
      }
    }
    document.addEventListener("click", select);
    return () => document.removeEventListener("click", select);
  }, []);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const el = e.currentTarget;
    const parsed = schema.safeParse(Object.fromEntries(new FormData(el)));
    if (!parsed.success) {
      const keys = parsed.error.issues.map((i) => String(i.path[0]));
      mark(keys);
      (el.elements.namedItem(keys[0]) as HTMLElement)?.focus();
      set("Check the highlighted fields.");
      return;
    }
    mark([]);
    set("Sending");
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
        signal: AbortSignal.timeout(18000),
      });
      if (res.ok) {
        el.reset();
        set("Inquiry sent. We’ll follow up by email.");
      } else
        set(
          res.status === 429
            ? "Too many requests. Please try again in 15 minutes."
            : "Unable to send your inquiry. Please try again later.",
        );
    } catch {
      set(
        "Delivery could not be confirmed. Check your connection and try again.",
      );
    }
  }
  function field(key: string, label: string, options?: string[]) {
    return (
      <label key={key}>
        {label}
        {options ? (
          <select
            name={key}
            aria-invalid={errors.includes(key)}
            required
            defaultValue=""
          >
            <option disabled value="">
              Select…
            </option>
            {options.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        ) : (
          <input
            name={key}
            aria-invalid={errors.includes(key)}
            required
            type={key === "email" ? "email" : "text"}
            minLength={2}
            maxLength={key === "email" ? 254 : 120}
          />
        )}
        {errors.includes(key) && (
          <small>Enter a valid {label.toLowerCase()}.</small>
        )}
      </label>
    );
  }
  return (
    <form
      aria-busy={state === "Sending"}
      onInput={(event) => {
        const { name } = event.target as HTMLInputElement;
        if (errors.includes(name)) mark(errors.filter((key) => key !== name));
        if (state && state !== "Sending") set("");
      }}
      method="post"
      action="/api/inquiry"
      ref={form}
      onSubmit={submit}
    >
      <noscript>Enable JavaScript to submit this form.</noscript>
      {field("name", "Full name")}
      {field("company", "Company name")}
      {field("email", "Business email")}
      {field("industry", "Industry")}
      {field("size", "Company size", sizes)}
      {field("service", "Service of interest", interests)}
      <label className="wide">
        Current security concerns
        <textarea
          required
          name="concerns"
          aria-invalid={errors.includes("concerns")}
          rows={4}
          minLength={10}
          maxLength={1500}
          aria-describedby="notice"
        />
        <span id="notice">
          Use 10–1,500 characters. Leave out passwords, credentials and
          sensitive infrastructure details.
        </span>
        {errors.includes("concerns") && (
          <small>Describe your concerns in at least 10 characters.</small>
        )}
      </label>
      <div className="wide">
        {field("method", "Preferred contact method", methods)}
      </div>
      <input
        hidden
        tabIndex={-1}
        autoComplete="off"
        name="website"
        aria-label="Leave blank"
      />
      <label className="wide consent">
        <input required type="checkbox" name="consent" />
        <span>
          I agree to Tornexus using my information to respond to this inquiry as
          described in the{" "}
          <a href="/privacy" target="_blank" rel="noopener">
            privacy policy
          </a>
          .
        </span>
      </label>
      <button disabled={state === "Sending"} className="btn primary wide">
        {state === "Sending" ? (
          <>
            Sending <LoaderCircle className="animate-spin" />
          </>
        ) : (
          <>
            Request a Consultation <ArrowUpRight />
          </>
        )}
      </button>
      <div
        className="wide"
        role="status"
        data-sent={state.startsWith("Inquiry sent")}
      >
        {state}
      </div>
    </form>
  );
}
