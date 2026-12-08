import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Send } from 'lucide-react';
import { SOCIAL_LINKS } from '../../data/skills';

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sentNotice, setSentNotice] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim() || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`
    );

    window.location.href = `mailto:rehimayesuf49@gmail.com?subject=${subject}&body=${body}`;
    setSentNotice(true);
    setName('');
    setEmail('');
    setMessage('');
  }

  return (
    <section
      id="contact"
      className="bg-[#F6F0E6] px-6 py-20 text-[#29231F]"
    >
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#B99A68]">
            04 · Get in Touch
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#29231F] sm:text-4xl">
            Let&apos;s build something thoughtful together.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#684B3A]">
            Open to software engineering internships, full-stack MERN collaborations, and
            project discussions. Reach out via any channel below or send a note directly.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-10 md:grid-cols-12">
          {/* Left Column: Direct Channels */}
          <div className="space-y-4 md:col-span-5">
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.name}
                href={item.url}
                target={item.url.startsWith('mailto:') ? undefined : '_blank'}
                rel={item.url.startsWith('mailto:') ? undefined : 'noreferrer'}
                className="flex items-center justify-between rounded-2xl border border-[#D9C8B0] bg-[#D9C8B0]/30 px-5 py-4 transition hover:border-[#B99A68] hover:bg-[#D9C8B0]/55"
              >
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-[#B99A68]">
                    {item.name}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#29231F]">
                    {item.handle}
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#684B3A]" />
              </a>
            ))}
          </div>

          {/* Right Column: Message Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-2xl border border-[#D9C8B0] bg-[#D9C8B0]/30 p-7 md:col-span-7"
          >
            <div>
              <label
                htmlFor="contact-name"
                className="block text-xs font-medium uppercase tracking-wider text-[#684B3A]"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="mt-2 w-full rounded-xl border border-[#D9C8B0] bg-[#F6F0E6] px-4 py-2.5 text-sm text-[#29231F] placeholder-[#684B3A]/60 focus:border-[#B99A68] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-xs font-medium uppercase tracking-wider text-[#684B3A]"
              >
                Your Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-2 w-full rounded-xl border border-[#D9C8B0] bg-[#F6F0E6] px-4 py-2.5 text-sm text-[#29231F] placeholder-[#684B3A]/60 focus:border-[#B99A68] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium uppercase tracking-wider text-[#684B3A]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about an internship role, project idea, or collaboration..."
                className="mt-2 w-full rounded-xl border border-[#D9C8B0] bg-[#F6F0E6] px-4 py-2.5 text-sm text-[#29231F] placeholder-[#684B3A]/60 focus:border-[#B99A68] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-[#29231F] px-6 py-3 text-xs font-medium uppercase tracking-widest text-[#F6F0E6] transition hover:bg-[#684B3A]"
              >
                <span>Send Message</span>
                <Send className="h-3.5 w-3.5 text-[#B99A68]" />
              </button>

              {sentNotice && (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#684B3A]">
                  <Check className="h-4 w-4 text-[#B99A68]" />
                  <span>Email client opened with your message</span>
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}