"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabaseClient";

const SECTIONS = [
  { href: "/admin/dashboard", label: "Stories" },
  { href: "/admin/dashboard/novels", label: "Novels" },
];

export default function ContentDashboard({
  table,
  basePath,
  title,
  noun,
  current,
}) {
  const router = useRouter();
  const supabase = createClient();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadItems();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table]);

  async function loadItems() {
    setLoading(true);
    const { data } = await supabase
      .from(table)
      .select("*")
      .order("created_at", { ascending: false });
    setItems(data || []);
    setLoading(false);
  }

  async function handleDelete(id, itemTitle) {
    if (!confirm(`Delete "${itemTitle}"? This can't be undone.`)) return;
    const { error } = await supabase.from(table).delete().eq("id", id);
    if (!error) setItems((prev) => prev.filter((p) => p.id !== id));
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/admin");
    router.refresh();
  }

  return (
    <main className="py--100">
      <div className="container--85">
        <nav className="flex items-center gap-3 mb-8">
          {SECTIONS.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className={`text--14 px--20 py--10 rounded-full border transition-colors ${
                current === s.href
                  ? "bg-gold text-cream border-gold"
                  : "bg-transparent text-charcoal border-sand hover:border-gold"
              }`}
            >
              {s.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-wrap items-center justify-between gap-4 mb-12">
          <h1
            className="text--40 text-charcoal"
            style={{ fontFamily: "var(--font-cinzel)" }}
          >
            {title}
          </h1>
          <div className="flex items-center space--15">
            <Link
              href={`${basePath}/new`}
              className="bg-gold hover:bg-soft-gold transition-colors text-cream text--15 px--30 py--10 rounded-full"
            >
              + New {noun}
            </Link>
            <button
              onClick={handleLogout}
              className="border border-sand text-charcoal hover:border-gold transition-colors text--15 px--30 py--10 rounded-full cursor-pointer"
            >
              Log out
            </button>
          </div>
        </div>

        {loading ? (
          <p className="text--16 text-text-gray">Loading...</p>
        ) : items.length === 0 ? (
          <p className="text--16 text-text-gray">
            No {noun}s yet. Create your first one.
          </p>
        ) : (
          <div className="flex flex-col space--15">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-4 bg-white border border-sand rounded-2xl px--30 py--20"
              >
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <span className="bg-soft-gray text-charcoal text--12 uppercase tracking-wider px-3 py-1 rounded-full">
                      {item.category}
                    </span>
                    {!item.published && (
                      <span className="bg-sand text-charcoal text--12 uppercase tracking-wider px-3 py-1 rounded-full">
                        Draft
                      </span>
                    )}
                  </div>
                  <p className="text--20 text-charcoal">{item.title}</p>
                </div>
                <div className="flex items-center space--10">
                  <Link
                    href={`${basePath}/edit/${item.id}`}
                    className="text--14 text-gold hover:underline"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(item.id, item.title)}
                    className="text--14 cursor-pointer hover:underline"
                    style={{ color: "#b3491f" }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
