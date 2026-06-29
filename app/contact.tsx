"use client";

import { useRef } from "react";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const form = useRef<HTMLFormElement>(null);

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.current) return;

    emailjs
      .sendForm(
        "service_ja9mfee",
        "template_lnvbyce",
        form.current,
        "UZG3xzHPrclwH6i3Q"
      )
      .then(
        () => {
          alert("Message sent successfully 🚀");
          form.current?.reset();
        },
        (error) => {
          console.error(error);
          alert("Failed to send message ❌");
        }
      );
  };

  return (
    <section
      id="contact"
      className="min-h-screen bg-slate-950 px-6 py-24 text-white relative border-t border-white/[0.03] flex items-center justify-center"
    >
      {/* Background radial highlight */}
      <div className="absolute bottom-0 right-0 w-[45vw] h-[45vw] rounded-full bg-blue-900/5 blur-[140px] pointer-events-none z-0" />

      <div className="max-w-xl w-full text-center relative z-10">
        <h2 className="text-sm font-semibold tracking-wider text-blue-500 uppercase mb-3">
          Get In Touch
        </h2>
        <h3 className="text-3xl md:text-5xl font-bold mb-6">
          Contact Me
        </h3>

        <p className="text-gray-400 mb-10 text-sm md:text-base">
          Have a role to discuss, a project to collaborate on, or just want to connect? Drop a message.
        </p>

        <form
          ref={form}
          onSubmit={sendEmail}
          className="glass-panel p-8 rounded-2xl shadow-2xl text-left border border-white/[0.05]"
        >
          <div className="mb-6">
            <label className="block mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">Name</label>
            <input
              type="text"
              name="from_name"
              required
              className="w-full p-3 rounded-lg bg-black/40 border border-white/10 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all text-sm"
              placeholder="Your Name"
            />
          </div>

          <div className="mb-6">
            <label className="block mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">Email</label>
            <input
              type="email"
              name="from_email"
              required
              className="w-full p-3 rounded-lg bg-black/40 border border-white/10 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all text-sm"
              placeholder="you@example.com"
            />
          </div>

          <div className="mb-6">
            <label className="block mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">Message</label>
            <textarea
              name="message"
              rows={4}
              required
              className="w-full p-3 rounded-lg bg-black/40 border border-white/10 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all text-sm"
              placeholder="Let me know how I can help..."
            ></textarea>
          </div>

          <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3.5 rounded-xl font-bold shadow-lg shadow-blue-500/10 hover:opacity-95 transition-all text-sm tracking-wide cursor-pointer">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}