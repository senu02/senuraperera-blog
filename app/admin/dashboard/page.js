"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabaseClient";

export default function DashboardPage() {
  const router = useRouter();
  const supabase = createClient();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPosts();
  }, []);

  async function loadPosts() {
    setLoading(true);
    const { data } = await supabase
      .from("posts")
      .select("*")
      .order("created_at", { ascending: false });
    setPosts(data || []);
    setLoading(false);
  }

  async function handleDelete(id, title) {
    if (!confirm(`Delete "${title}"? This can't be undone.`)) return;
    const { error } = await supabase.from("posts").delete().eq("id", id);
    if (!error) setPosts((prev) => prev.filter((p) => p.id !== id));
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/admin");
    router.refresh();
  }

  return (
    <main className="py--100">
      <div className="container--85">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-12">
          <h1
            className="text--40 text-charcoal"
            style={{ fontFamily: "var(--font-cinzel)" }}
          >
            Manage stories
          </h1>
          <div className="flex items-center space--15">
            <Link
              href="/admin/dashboard/new"
              className="bg-gold hover:bg-soft-gold transition-colors text-cream text--15 px--30 py--10 rounded-full"
            >
              + New story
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
        ) : posts.length === 0 ? (
          <p className="text--16 text-text-gray">
            No stories yet. Create your first one.
          </p>
        ) : (
          <div className="flex flex-col space--15">
            {posts.map((post) => (
              <div
                key={post.id}
                className="flex flex-wrap items-center justify-between gap-4 bg-white border border-sand rounded-2xl px--30 py--20"
              >
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <span className="bg-soft-gray text-charcoal text--12 uppercase tracking-wider px-3 py-1 rounded-full">
                      {post.category}
                    </span>
                    {!post.published && (
                      <span className="bg-sand text-charcoal text--12 uppercase tracking-wider px-3 py-1 rounded-full">
                        Draft
                      </span>
                    )}
                  </div>
                  <p className="text--20 text-charcoal">{post.title}</p>
                </div>
                <div className="flex items-center space--10">
                  <Link
                    href={`/admin/dashboard/edit/${post.id}`}
                    className="text--14 text-gold hover:underline"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(post.id, post.title)}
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
