"use client";

import { useState } from "react";
import { api } from "../lib/api";

type Field = {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  defaultValue?: string;
};

export function ClientForm<T>({
  title,
  endpoint,
  method = "POST",
  fields,
  submitLabel,
  successMessage
}: {
  title: string;
  endpoint: string;
  method?: "POST" | "PATCH";
  fields: Field[];
  submitLabel: string;
  successMessage: string;
}) {
  const [message, setMessage] = useState<string>("");
  const [error, setError] = useState<string>("");

  async function onSubmit(formData: FormData) {
    setMessage("");
    setError("");
    const body = Object.fromEntries(
      fields
        .map((field) => [field.name, String(formData.get(field.name) ?? "").trim()])
        .filter(([, value]) => value !== "")
    );
    const result = await api<T>(endpoint, {
      method,
      body: JSON.stringify(body)
    });
    if (result.error) {
      setError(result.error.message);
      return;
    }
    setMessage(successMessage);
  }

  return (
    <section className="panel">
      <form className="form" action={onSubmit}>
        <h1>{title}</h1>
        {fields.map((field) => (
          <div className="field" key={field.name}>
            <label htmlFor={field.name}>{field.label}</label>
            <input
              id={field.name}
              name={field.name}
              type={field.type ?? "text"}
              placeholder={field.placeholder}
              defaultValue={field.defaultValue}
            />
          </div>
        ))}
        <button className="button" type="submit">
          {submitLabel}
        </button>
        {message ? <div className="message">{message}</div> : null}
        {error ? <div className="message error">{error}</div> : null}
      </form>
    </section>
  );
}
