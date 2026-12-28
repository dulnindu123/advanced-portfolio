"use client";

import { useState, useEffect, FormEvent } from "react";
import { motion } from "framer-motion";
import { MessageSquareQuote, Send, User, Heart, Loader2 } from "lucide-react";

const PROJECT_ID = "dulla404-portfolio";
const BASE_URL = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents`;

interface CommentItem {
  id: string;
  name: string;
  message: string;
  createdAt: string;
}

function makeId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID().replace(/-/g, "");
  }
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
}

function formatDate(iso: string): string {
  if (!iso) return "Just now";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "Just now";
  return d.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function ReviewWall() {
  const [comments, setComments] = useState<CommentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const loadComments = async () => {
    try {
      const res = await fetch(
        `${BASE_URL}/community_comments?orderBy=createdAt%20desc&pageSize=50`
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const docs: CommentItem[] = (data.documents || []).map(
        (doc: {
          name: string;
          fields?: {
            name?: { stringValue?: string };
            message?: { stringValue?: string };
            createdAt?: { timestampValue?: string };
          };
        }) => ({
          id: doc.name.split("/").pop() || makeId(),
          name: doc.fields?.name?.stringValue || "Anonymous",
          message: doc.fields?.message?.stringValue || "",
          createdAt: doc.fields?.createdAt?.timestampValue || "",
        })
      );
      setComments(docs);
    } catch {
      setStatus({ type: "err", text: "Could not load comments right now." });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadComments();
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanMsg = message.trim();
    if (!cleanName || !cleanMsg) {
      setStatus({ type: "err", text: "Please enter both your name and a message." });
      return;
    }

    setSubmitting(true);
    setStatus(null);
    const docId = makeId();

    try {
      const res = await fetch(`${BASE_URL}:commit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          writes: [
            {
              currentDocument: { exists: false },
              update: {
                name: `projects/${PROJECT_ID}/databases/(default)/documents/community_comments/${docId}`,
                fields: {
                  name: { stringValue: cleanName },
                  message: { stringValue: cleanMsg },
                },
              },
              updateTransforms: [
                {
                  fieldPath: "createdAt",
                  setToServerValue: "REQUEST_TIME",
                },
              ],
            },
          ],
        }),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      setComments((prev) => [
        {
          id: docId,
          name: cleanName,
          message: cleanMsg,
          createdAt: new Date().toISOString(),
        },
        ...prev,
      ]);
      setName("");
      setMessage("");
      setStatus({ type: "ok", text: "Thanks for leaving a note!" });
    } catch {
      setStatus({ type: "err", text: "Failed to post comment. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="reviews"
      className="py-24 px-6 md:px-12 bg-background border-t border-card-border relative overflow-hidden"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <MessageSquareQuote className="text-accent" size={32} />
            <h2 className="text-3xl md:text-5xl font-black">
              Community <span className="text-accent">Wall</span>
            </h2>
          </div>
          <div className="w-20 h-1 bg-gradient-to-r from-accent to-purple-600 rounded-full mx-auto mb-6"></div>
          <p className="text-secondary max-w-2xl mx-auto text-lg">
            No login required. Leave your thoughts, feedback, or just say hello!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass p-6 md:p-8 rounded-[2.5rem] border border-card-border bg-white/5 space-y-8"
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="wall-name" className="block text-xs font-mono text-secondary mb-1.5">
                  YOUR NAME
                </label>
                <input
                  id="wall-name"
                  name="name"
                  type="text"
                  maxLength={60}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Alex"
                  className="w-full px-4 py-3 rounded-xl bg-background/60 border border-card-border focus:border-accent focus:outline-none text-primary text-sm transition-colors"
                  required
                />
              </div>
              <div className="flex items-end">
                <p className="text-xs text-secondary/70 pb-3">
                  Public & instant — no sign-in needed.
                </p>
              </div>
            </div>

            <div>
              <label htmlFor="wall-message" className="block text-xs font-mono text-secondary mb-1.5">
                MESSAGE
              </label>
              <textarea
                id="wall-message"
                name="message"
                rows={3}
                maxLength={500}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write a comment or feedback..."
                className="w-full px-4 py-3 rounded-xl bg-background/60 border border-card-border focus:border-accent focus:outline-none text-primary text-sm resize-none transition-colors"
                required
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs">
                {status && (
                  <span className={status.type === "ok" ? "text-emerald-400" : "text-red-400"}>
                    {status.text}
                  </span>
                )}
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent hover:bg-accent-hover text-white font-semibold text-sm transition-all disabled:opacity-60 cursor-pointer"
              >
                {submitting ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                {submitting ? "Posting..." : "Post Comment"}
              </button>
            </div>
          </form>

          <div className="border-t border-card-border pt-6 space-y-4">
            <div className="text-xs font-mono text-secondary uppercase tracking-wider">
              {comments.length} {comments.length === 1 ? "Comment" : "Comments"}
            </div>

            {loading ? (
              <div className="py-10 flex items-center justify-center gap-2 text-secondary text-sm">
                <Loader2 size={18} className="animate-spin text-accent" />
                Loading comments...
              </div>
            ) : comments.length === 0 ? (
              <div className="py-10 text-center text-secondary text-sm">
                No comments yet. Be the first to leave one!
              </div>
            ) : (
              <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
                {comments.map((c) => (
                  <div
                    key={c.id}
                    className="p-4 rounded-2xl bg-background/50 border border-card-border/70"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <div className="flex items-center gap-2 font-semibold text-primary text-sm">
                        <span className="w-6 h-6 rounded-full bg-accent/15 text-accent flex items-center justify-center">
                          <User size={13} />
                        </span>
                        {c.name}
                      </div>
                      <span className="text-[11px] font-mono text-secondary/70">
                        {formatDate(c.createdAt)}
                      </span>
                    </div>
                    <p className="text-secondary text-sm leading-relaxed whitespace-pre-wrap break-words pl-8">
                      {c.message}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </motion.div>

        <div className="mt-8 flex items-center justify-center gap-2 text-xs text-secondary/50">
          <Heart size={14} className="text-red-500" />
          <span>Instant & No-Login Feedback Enabled</span>
        </div>
      </div>
    </section>
  );
}
