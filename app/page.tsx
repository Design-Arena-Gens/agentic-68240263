/* eslint-disable @next/next/no-img-element */
"use client";

import { useCallback, useMemo, useState } from "react";

function todayId() {
  const now = new Date();
  const y = now.getUTCFullYear();
  const m = String(now.getUTCMonth() + 1).padStart(2, "0");
  const d = String(now.getUTCDate()).padStart(2, "0");
  return `${y}${m}${d}`;
}

const PROD_BASE = "https://agentic-68240263.vercel.app";
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || PROD_BASE;

export default function Page() {
  const [posting, setPosting] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const id = useMemo(() => todayId(), []);
  const imageUrl = `${BASE_URL}/api/image/${id}`;

  const postNow = useCallback(async () => {
    setPosting(true);
    setResult(null);
    setError(null);
    try {
      const res = await fetch("/api/post", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Unknown error");
      setResult(`Posted! creation_id=${data.creation_id} published=${data.published}`);
    } catch (e: any) {
      setError(e.message || "Failed to post");
    } finally {
      setPosting(false);
    }
  }, [id]);

  return (
    <main
      style={{
        maxWidth: 960,
        margin: "0 auto",
        padding: "32px 20px 80px",
      }}
    >
      <h1 style={{ margin: 0, fontSize: 28 }}>Daily Instagram Agent</h1>
      <p style={{ color: "#4b5563", marginTop: 6 }}>
        Generates a daily post and can publish to Instagram.
      </p>

      <section
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 24,
          alignItems: "start",
          marginTop: 24,
        }}
      >
        <div
          style={{
            background: "white",
            borderRadius: 12,
            padding: 16,
            boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
          }}
        >
          <h2 style={{ marginTop: 0, fontSize: 18 }}>Preview</h2>
          <img
            alt="daily"
            src={imageUrl}
            style={{
              width: "100%",
              height: "auto",
              borderRadius: 8,
              border: "1px solid #e5e7eb",
              background: "#eee",
            }}
          />
          <p style={{ fontSize: 12, color: "#6b7280", marginTop: 8 }}>
            Image URL: <code>{imageUrl}</code>
          </p>
        </div>

        <div
          style={{
            background: "white",
            borderRadius: 12,
            padding: 16,
            boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
          }}
        >
          <h2 style={{ marginTop: 0, fontSize: 18 }}>Actions</h2>
          <button
            onClick={postNow}
            disabled={posting}
            style={{
              padding: "10px 14px",
              borderRadius: 8,
              border: "1px solid #111827",
              background: posting ? "#9ca3af" : "#111827",
              color: "white",
              cursor: posting ? "not-allowed" : "pointer",
            }}
          >
            {posting ? "Posting?" : "Post to Instagram"}
          </button>
          {result && (
            <p style={{ color: "#065f46", marginTop: 12 }}>
              {result}
            </p>
          )}
          {error && (
            <p style={{ color: "#991b1b", marginTop: 12 }}>
              Error: {error}
            </p>
          )}
          <p style={{ color: "#6b7280", fontSize: 12, marginTop: 16 }}>
            Ensure server env vars are set: <code>IG_USER_ID</code> and{" "}
            <code>IG_ACCESS_TOKEN</code>.
          </p>
        </div>
      </section>
    </main>
  );
}

