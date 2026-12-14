import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail, Send } from "lucide-react";

interface ContactChannel {
  id: string;
  label: string;
  value: string;
  href: string;
  kind: "github" | "linkedin" | "telegram" | "email";
}

const CHANNELS: ContactChannel[] = [
  {
    id: "github",
    label: "GITHUB",
    value: "@coe14",
    href: "https://github.com/coe14",
    kind: "github",
  },
  {
    id: "linkedin",
    label: "LINKEDIN",
    value: "Rehima Yesuf",
    href: "https://www.linkedin.com/in/rehima-yesuf",
    kind: "linkedin",
  },
  {
    id: "telegram",
    label: "TELEGRAM",
    value: "@Dvp_272022",
    href: "https://t.me/Dvp_272022",
    kind: "telegram",
  },
  {
    id: "email",
    label: "EMAIL",
    value: "rehimayesuf49@gmail.com",
    href: "mailto:rehimayesuf49@gmail.com",
    kind: "email",
  },
];

function ChannelBadgeIcon({ kind }: { kind: ContactChannel["kind"] }) {
  if (kind === "email") {
    return <Mail className="h-4 w-4 text-[#29231F]" aria-hidden="true" />;
  }
  if (kind === "telegram") {
    return <Send className="h-4 w-4 text-[#29231F]" aria-hidden="true" />;
  }
  if (kind === "github") {
    return (
      <span
        aria-hidden="true"
        className="font-mono text-xs font-bold text-[#29231F]"
      >
        GH
      </span>
    );
  }
  return (
    <span
      aria-hidden="true"
      className="font-mono text-xs font-bold text-[#29231F]"
    >
      IN
    </span>
  );
}

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("rehimayesuf49@gmail.com");
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`
    );

    window.location.href = `mailto:rehimayesuf49@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section
      id="contact"
      className="relative border-t border-[#B99A68]/30 bg-[#F6F0E6] py-24 md:py-28"
    >
      {/* Top subtle divider ornament */}
      <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 bg-[#F6F0E6] px-3">
        <span className="block h-2.5 w-2.5 rotate-45 border border-[#B99A68]" />
      </div>

      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <p className="font-mono text-xs tracking-[0.2em] text-[#B99A68]">
                05 · GET IN TOUCH
              </p>
              <h2 className="mt-2 font-serif text-4xl font-normal tracking-tight text-[#29231F] sm:text-5xl">
                Contact
              </h2>
              <div className="mt-4 h-[2px] w-12 bg-[#B99A68]" />

              <p className="mt-6 text-sm leading-relaxed text-[#29231F]/75">
                Based in Ethiopia (UTC+3) · Available for remote internships,
                full-stack engineering roles, and collaborative builds.
              </p>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#B99A68]/50 bg-[#EFE8DC] px-4 py-2 font-mono text-xs text-[#29231F] transition hover:border-[#29231F] hover:bg-[#29231F] hover:text-[#F6F0E6]"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#58B92B]" />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Email Address</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-10 lg:col-span-8"
          >
            {/* Headline & Intro */}
            <div className="space-y-3">
              <h3 className="font-serif text-3xl font-normal leading-snug text-[#29231F] sm:text-4xl">
                Let&apos;s build something thoughtful together.
              </h3>
              <p className="max-w-2xl text-sm leading-relaxed text-[#29231F]/80 sm:text-base">
                Open to software engineering internships, full-stack MERN
                collaborations, and project discussions. Reach out via any
                channel below or send a note directly.
              </p>
            </div>

            {/* Channels + Direct Message Form Grid */}
            <div className="grid items-start gap-6 md:grid-cols-12">
              {/* Left 5 Cols: Contact Channel Cards */}
              <div className="space-y-3 md:col-span-5">
                {CHANNELS.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    target={item.kind === "email" ? undefined : "_blank"}
                    rel={item.kind === "email" ? undefined : "noreferrer"}
                    className="group flex items-center justify-between rounded-2xl border border-[#B99A68]/35 bg-[#EFE8DC]/85 p-4 transition duration-200 hover:-translate-y-0.5 hover:border-[#29231F] hover:bg-[#EFE8DC]"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#B99A68]/40 bg-[#F6F0E6]">
                        <ChannelBadgeIcon kind={item.kind} />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B99A68]">
                          {item.label}
                        </p>
                        <p className="mt-0.5 truncate text-sm font-medium text-[#29231F]">
                          {item.value}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#29231F]/60 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#29231F]" />
                  </a>
                ))}
              </div>

              {/* Right 7 Cols: Direct Message Card */}
              <form
                onSubmit={handleSubmit}
                className="space-y-5 rounded-2xl border border-[#B99A68]/35 bg-[#EFE8DC]/85 p-6 shadow-2xs md:col-span-7"
              >
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#29231F]/80"
                  >
                    YOUR NAME
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="mt-2 w-full rounded-xl border border-[#B99A68]/40 bg-[#F6F0E6] px-4 py-2.5 text-sm text-[#29231F] placeholder-[#29231F]/40 outline-none transition focus:border-[#29231F]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#29231F]/80"
                  >
                    YOUR EMAIL
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-xl border border-[#B99A68]/40 bg-[#F6F0E6] px-4 py-2.5 text-sm text-[#29231F] placeholder-[#29231F]/40 outline-none transition focus:border-[#29231F]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#29231F]/80"
                  >
                    MESSAGE
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about an internship role, project idea, or collaboration..."
                    className="mt-2 w-full resize-y rounded-xl border border-[#B99A68]/40 bg-[#F6F0E6] px-4 py-3 text-sm text-[#29231F] placeholder-[#29231F]/40 outline-none transition focus:border-[#29231F]"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#29231F] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#F6F0E6] transition hover:bg-[#2D6A4F]"
                  >
                    <span>SEND MESSAGE</span>
                    <Send className="h-3.5 w-3.5" />
                  </button>

                  {submitted && (
                    <span className="font-mono text-xs text-[#2D6A4F]">
                      Opening your email client...
                    </span>
                  )}
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}