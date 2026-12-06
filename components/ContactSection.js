"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
    website: "",
  });

  const [status, setStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("loading");

    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Request failed");
      }
    } catch (err) {
      console.error(err);
      setErrorMsg(err.message);
      setStatus("error");
      return;
    }

    setStatus("success");
    setForm({
      name: "",
      email: "",
      message: "",
      website: "",
    });
  }

  return (
    <section className="bg-soft-gray py--130">
      <div className="container--50">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center mb-12 flex flex-col items-center"
        >
          <span className="text--14 tracking-[0.3em] uppercase text-gold mb-3 block">
            Get in touch
          </span>

          <h2
            className="text--40 text-charcoal"
            style={{ fontFamily: "var(--font-cinzel)" }}
          >
            Let&apos;s connect
          </h2>

          <motion.span
            initial={{ width: 0 }}
            whileInView={{ width: 56 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="h-[2px] bg-gold rounded-full mt-4"
          />

          <p className="text--16 text-ash max-w-xl mx-auto mt-6">
            Have a question, an idea to discuss, or simply want to connect? Feel
            free to send me a message. I&apos;d be happy to hear from you.
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="flex flex-col space--20"
        >
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            value={form.website}
            onChange={(e) => setForm({ ...form, website: e.target.value })}
            className="hidden"
          />

          <div className="rounded-xl focus-within:shadow-[0_0_0_3px_rgba(142,116,75,0.2)] transition-shadow duration-300">
            <input
              required
              type="text"
              placeholder="Your name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full bg-white border border-sand rounded-xl px--20 py--15 text--16 text-charcoal outline-none focus:border-gold transition-colors"
            />
          </div>

          <div className="rounded-xl focus-within:shadow-[0_0_0_3px_rgba(142,116,75,0.2)] transition-shadow duration-300">
            <input
              required
              type="email"
              placeholder="Your email address"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full bg-white border border-sand rounded-xl px--20 py--15 text--16 text-charcoal outline-none focus:border-gold transition-colors"
            />
          </div>

          <div className="rounded-xl focus-within:shadow-[0_0_0_3px_rgba(142,116,75,0.2)] transition-shadow duration-300">
            <textarea
              required
              rows={5}
              placeholder="Write your message..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full bg-white border border-sand rounded-xl px--20 py--15 text--16 text-charcoal outline-none focus:border-gold transition-colors resize-none"
            />
          </div>

          <motion.button
            type="submit"
            disabled={status === "loading"}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="bg-gold hover:bg-soft-gold transition-colors text-cream text--16 py--15 rounded-full disabled:opacity-60 cursor-pointer"
          >
            {status === "loading" ? "Sending..." : "Send message"}
          </motion.button>

          <AnimatePresence mode="wait">
            {status === "success" && (
              <motion.p
                key="success"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="text--14 text-center"
                style={{ color: "#4a7c59" }}
              >
                Thank you for reaching out. Your message has been sent
                successfully.
              </motion.p>
            )}

            {status === "error" && (
              <motion.p
                key="error"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="text--14 text-center"
                style={{ color: "#b3491f" }}
              >
                {errorMsg ||
                  "Something went wrong while sending your message. Please try again."}
              </motion.p>
            )}
          </AnimatePresence>
        </motion.form>
      </div>
    </section>
  );
}
