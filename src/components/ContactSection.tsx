import { useState } from "react";
import { Check, Copy, ExternalLink, Github, Linkedin, Mail, Phone, Send } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

interface ContactSectionProps {
  onCopy: (text: string, label: string) => void;
}

const TOPICS = [
  "Software Engineering Internship",
  "AI / ML Engineering Role",
  "Full-Stack Project Collaboration",
];

export function ContactSection({ onCopy }: ContactSectionProps) {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [senderName, setSenderName] = useState("");
  const [message, setMessage] = useState("");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const composedBody =
    message.trim() ||
    `Hi Pranav,\n\nI saw your portfolio (SandboxAgent, InsightAI, AI4Mars) and would love to connect regarding a ${topic.toLowerCase()}.\n\nBest,\n${senderName.trim() || "[Your Name]"}`;

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `${topic} — Connecting via Portfolio`,
  )}&body=${encodeURIComponent(composedBody)}`;

  const copyWithFeedback = (val: string, label: string) => {
    onCopy(val, label);
    setCopiedKey(label);
    window.setTimeout(() => setCopiedKey(null), 1800);
  };

  return (
    <section
      id="contact"
      className="border-t border-slate-200/80 py-16 sm:py-20 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-cyan-700 dark:text-cyan-400">
              <Mail className="h-3.5 w-3.5" />
              <span>Get In Touch</span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
              Let&apos;s Build Something Practical
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-zinc-300">
              Actively seeking internships and entry-level opportunities across Full-Stack
              Engineering, AI Systems, and Machine Learning. Reach out directly or compose a
              message on the right.
            </p>

            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-3.5 dark:border-zinc-800 dark:bg-zinc-900">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                  <div>
                    <div className="text-[11px] text-slate-500 dark:text-zinc-400">Email</div>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="font-mono text-xs font-medium text-slate-900 hover:underline dark:text-zinc-100"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyWithFeedback(PROFILE.email, "Email")}
                  className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:text-slate-900 dark:border-zinc-800 dark:text-zinc-400"
                  aria-label="Copy email"
                >
                  {copiedKey === "Email" ? (
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-3.5 dark:border-zinc-800 dark:bg-zinc-900">
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                  <div>
                    <div className="text-[11px] text-slate-500 dark:text-zinc-400">Phone</div>
                    <a
                      href={`tel:${PROFILE.phone}`}
                      className="font-mono text-xs font-medium text-slate-900 hover:underline dark:text-zinc-100"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyWithFeedback(PROFILE.phone, "Phone")}
                  className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:text-slate-900 dark:border-zinc-800 dark:text-zinc-400"
                  aria-label="Copy phone"
                >
                  {copiedKey === "Phone" ? (
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-3.5 transition hover:border-cyan-500/40 dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div className="flex items-center gap-3">
                  <Github className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                  <div>
                    <div className="text-[11px] text-slate-500 dark:text-zinc-400">GitHub</div>
                    <div className="font-mono text-xs font-medium text-slate-900 dark:text-zinc-100">
                      github.com/{PROFILE.githubHandle}
                    </div>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-slate-400" />
              </a>

              {PROFILE.linkedinUrl && (
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-3.5 transition hover:border-cyan-500/40 dark:border-zinc-800 dark:bg-zinc-900"
                >
                  <div className="flex items-center gap-3">
                    <Linkedin className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                    <div>
                      <div className="text-[11px] text-slate-500 dark:text-zinc-400">LinkedIn</div>
                      <div className="font-mono text-xs font-medium text-slate-900 dark:text-zinc-100">
                        in/pranav-gonuguntla-239129311
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-slate-400" />
                </a>
              )}
            </div>
          </div>

          {/* Interactive Message Composer */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/80">
              <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                Quick Outreach Composer
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400">
                Pick a topic to pre-fill a message you can launch in your email app or copy in one click.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {TOPICS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTopic(t)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      topic === t
                        ? "bg-cyan-600 text-white dark:bg-cyan-400 dark:text-zinc-950"
                        : "border border-slate-200 bg-slate-50 text-slate-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              <div className="mt-4 space-y-3">
                <div>
                  <label className="block font-mono text-[11px] font-medium text-slate-500 dark:text-zinc-400">
                    Your Name / Team (optional)
                  </label>
                  <input
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g. Alex from Engineering"
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-cyan-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[11px] font-medium text-slate-500 dark:text-zinc-400">
                    Message Preview
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={composedBody}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-cyan-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
                  />
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-cyan-400 dark:text-zinc-950 dark:hover:bg-cyan-300"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Open in Email App</span>
                </a>

                <button
                  type="button"
                  onClick={() => copyWithFeedback(composedBody, "Draft message")}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 transition hover:border-cyan-500/50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                >
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Message</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
