"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabaseClient";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      setError("Incorrect email or password.");
      return;
    }

    router.push("/admin/dashboard");
    router.refresh();
  }

  return (
    <main className="min-h-[70vh] flex items-center justify-center py--130">
      <div className="container--35 max-w-md">
        <div className="text-center mb-10">
          <h1
            className="text--40 text-charcoal"
            style={{ fontFamily: "var(--font-cinzel)" }}
          >
            Admin sign in
          </h1>
          <p className="text--15 text-text-gray mt-2">
            Manage stories for Amber Journal
          </p>
        </div>

        <form onSubmit={handleLogin} className="flex flex-col space--20">
          <input
            required
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-white border border-sand rounded-xl px--20 py--15 text--16 text-charcoal outline-none focus:border-gold transition-colors"
          />
          <input
            required
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-white border border-sand rounded-xl px--20 py--15 text--16 text-charcoal outline-none focus:border-gold transition-colors"
          />

          {error && (
            <p className="text--14 text-center" style={{ color: "#b3491f" }}>
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="bg-gold hover:bg-soft-gold transition-colors text-cream text--16 py--15 rounded-full disabled:opacity-60 cursor-pointer"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>
      </div>
    </main>
  );
}
