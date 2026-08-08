"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabaseClient";

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("idle");

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("loading");

    const supabase = createClient();

    const { error } = await supabase.from("messages").insert({
      name: form.name,
      email: form.email,
      message: form.message,
    });

    if (error) {
      console.error(error);
      setStatus("error");
      return;
    }

    setStatus("success");
    setForm({
      name: "",
      email: "",
      message: "",
    });
  }

  return (
    <section className="bg-soft-gray py--130">
      <div className="container--50">
        <div className="text-center mb-12">
          <span className="text--14 tracking-[0.3em] uppercase text-gold mb-3 block">
            Get in touch
          </span>

          <h2
            className="text--40 text-charcoal"
            style={{ fontFamily: "var(--font-cinzel)" }}
          >
            Let&apos;s connect
          </h2>

          <p className="text--16 text-ash max-w-xl mx-auto mt-4">
            Have a question, an idea to discuss, or simply want to connect? Feel
            free to send me a message. I&apos;d be happy to hear from you.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col space--20">
          <input
            required
            type="text"
            placeholder="Your name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full bg-white border border-sand rounded-xl px--20 py--15 text--16 text-charcoal outline-none focus:border-gold transition-colors"
          />

          <input
            required
            type="email"
            placeholder="Your email address"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full bg-white border border-sand rounded-xl px--20 py--15 text--16 text-charcoal outline-none focus:border-gold transition-colors"
          />

          <textarea
            required
            rows={5}
            placeholder="Write your message..."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full bg-white border border-sand rounded-xl px--20 py--15 text--16 text-charcoal outline-none focus:border-gold transition-colors resize-none"
          />

          <button
            type="submit"
            disabled={status === "loading"}
            className="bg-gold hover:bg-soft-gold transition-colors text-cream text--16 py--15 rounded-full disabled:opacity-60 cursor-pointer"
          >
            {status === "loading" ? "Sending..." : "Send message"}
          </button>

          {status === "success" && (
            <p className="text--14 text-center" style={{ color: "#4a7c59" }}>
              Thank you for reaching out. Your message has been sent
              successfully.
            </p>
          )}

          {status === "error" && (
            <p className="text--14 text-center" style={{ color: "#b3491f" }}>
              Something went wrong while sending your message. Please try again.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
