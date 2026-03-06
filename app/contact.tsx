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
      className="min-h-screen bg-gradient-to-br from-slate-900 via-black to-slate-900 px-6 py-24 text-white"
    >
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-10">
          Contact Me
        </h2>

        <p className="text-gray-400 mb-12">
          Have an opportunity or want to collaborate?
          Send me a message.
        </p>

        <form
          ref={form}
          onSubmit={sendEmail}
          className="bg-slate-800 p-8 rounded-2xl shadow-lg text-left"
        >
          <div className="mb-6">
            <label className="block mb-2 text-gray-300">Name</label>
            <input
              type="text"
              name="from_name"
              required
              className="w-full p-3 rounded-lg bg-slate-900 border border-gray-700 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="mb-6">
            <label className="block mb-2 text-gray-300">Email</label>
            <input
              type="email"
              name="from_email"
              required
              className="w-full p-3 rounded-lg bg-slate-900 border border-gray-700 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="mb-6">
            <label className="block mb-2 text-gray-300">Message</label>
            <textarea
              name="message"
              rows={4}
              required
              className="w-full p-3 rounded-lg bg-slate-900 border border-gray-700 focus:outline-none focus:border-blue-500"
            ></textarea>
          </div>

          <button className="w-full bg-blue-600 py-3 rounded-xl font-semibold hover:bg-blue-700 transition">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}