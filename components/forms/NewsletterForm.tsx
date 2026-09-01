"use client";

import { useState, type FormEvent } from "react";
import Icon from "@/components/ui/Icon";

type Status = "idle" | "loading" | "success" | "error";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = (await response.json()) as { message: string };

      if (!response.ok) {
        setStatus("error");
        setMessage(data.message);
        return;
      }

      setStatus("success");
      setMessage(data.message);
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Une erreur est survenue. Merci de réessayer.");
    }
  }

  return (
    <div>
      <form className="flex gap-2" onSubmit={handleSubmit} noValidate>
        <label htmlFor="newsletter-email" className="sr-only">
          Adresse e-mail
        </label>
        <input
          id="newsletter-email"
          className="bg-transparent border border-on-ink/20 px-4 py-2 text-sm text-on-ink placeholder:text-on-ink/40 focus:outline-none focus:border-accent w-full"
          placeholder="votre@email.com"
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          disabled={status === "loading"}
        />
        <button
          type="submit"
          disabled={status === "loading"}
          aria-label="S'abonner à la newsletter"
          className="border border-on-ink/20 text-on-ink p-2 hover:bg-accent hover:border-accent transition-all disabled:opacity-50 shrink-0"
        >
          <Icon name="arrow-right" className="w-4 h-4" />
        </button>
      </form>
      {message ? (
        <p
          role="status"
          className={`font-mono text-[11px] uppercase tracking-wide mt-2 ${
            status === "error" ? "text-accent" : "text-on-ink/60"
          }`}
        >
          {message}
        </p>
      ) : null}
    </div>
  );
}
