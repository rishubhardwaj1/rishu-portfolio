"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm(
        "service_p2lyhjx",
        "template_2v5izrj",
        e.target,
        "q1OnWYv_P23Skczx2"
      )
      .then(
        () => {
          alert("Message sent successfully!");
          e.target.reset();
          setLoading(false);
        },
        (error) => {
          console.error(error);
          alert("Something went wrong. Try again.");
          setLoading(false);
        }
      );
  };

  return (
    <form onSubmit={sendEmail} className="space-y-4">
      <input
        type="text"
        name="from_name"
        placeholder="Your Name"
        required
        className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:outline-none"
      />

      <input
        type="email"
        name="from_email"
        placeholder="Your Email"
        required
        className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:outline-none"
      />

      <textarea
        name="message"
        rows="5"
        placeholder="Your Message"
        required
        className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:outline-none"
      />

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-700 transition font-semibold"
      >
        {loading ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
