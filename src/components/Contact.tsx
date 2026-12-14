
import React, { useState } from "react";
import { Mail, Send, AlertCircle } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Feedback",
    message: ""
  });

  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      setErrorMessage("Please fill in all required fields.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(formData.email.trim())) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    const subject = encodeURIComponent(formData.subject);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );

    window.location.href = `mailto:omarsassi328@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 md:py-20">
      <div className="space-y-8 animate-in fade-in duration-300">

        <div className="border-b border-zinc-200 dark:border-zinc-850 pb-8 space-y-4">
          <div className="flex items-center gap-3 text-violet-600 dark:text-violet-400">
            <Mail className="w-8 h-8" />
            <span className="text-xs font-bold tracking-widest uppercase">
              Support &amp; Feedback
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
            Contact Us
          </h1>

          <p className="text-zinc-600 dark:text-zinc-400 max-w-xl text-sm sm:text-base leading-relaxed">
            Have a question about NameFuse, encountered a bug, or want to
            discuss a collaboration? We would love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">

          <div className="md:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-850 bg-zinc-100/30 dark:bg-zinc-900/10 space-y-3">
              <h3 className="font-bold text-zinc-800 dark:text-zinc-250 text-sm sm:text-base">
                Get in Touch
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 text-xs sm:text-sm leading-relaxed">
                For questions, feedback, or business inquiries, you can contact
                us directly by email. We aim to respond as soon as possible.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-850 bg-zinc-100/30 dark:bg-zinc-900/10 space-y-3">
              <h3 className="font-bold text-zinc-800 dark:text-zinc-250 text-sm sm:text-base">
                Email Contact
              </h3>
              <a
                href="mailto:omarsassi328@gmail.com"
                className="text-violet-600 dark:text-violet-400 font-bold font-mono text-xs sm:text-sm hover:underline break-all"
              >
                omarsassi328@gmail.com
              </a>
            </div>
          </div>

          <div className="md:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="p-6 sm:p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/30 shadow-sm backdrop-blur-sm space-y-5"
            >
              <div className="p-4 rounded-xl bg-violet-50 dark:bg-violet-950/20 border border-violet-200 dark:border-violet-500/20 text-violet-700 dark:text-violet-300 text-xs sm:text-sm">
                Submitting this form opens your email application. You will
                need to send the email yourself. Your message is not sent
                automatically by this website.
              </div>

              {errorMessage && (
                <div className="p-4 rounded-xl bg-red-550/10 dark:bg-red-950/20 border border-red-200 dark:border-red-500/20 text-red-600 dark:text-red-400 text-xs sm:text-sm flex items-center gap-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="space-y-2">
                <label htmlFor="contact-name" className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
                  Your Name <span className="text-red-500">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 focus:border-violet-500 focus:ring-1 focus:ring-violet-500/50 text-zinc-800 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-600 text-sm font-medium transition-all focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-email" className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 focus:border-violet-500 focus:ring-1 focus:ring-violet-500/50 text-zinc-800 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-600 text-sm font-medium transition-all focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-subject" className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
                  Inquiry Subject
                </label>
                <select
                  id="contact-subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 focus:border-violet-500 focus:ring-1 focus:ring-violet-500/50 text-zinc-800 dark:text-zinc-200 text-sm font-medium transition-all focus:outline-none cursor-pointer"
                >
                  <option value="Feedback">General Feedback</option>
                  <option value="Bug Report">Technical Bug Report</option>
                  <option value="Partnership">Business/Partnership</option>
                  <option value="Feature Request">New Generator Request</option>
                  <option value="Other">Other Inquiry</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-message" className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">
                  Your Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 focus:border-violet-500 focus:ring-1 focus:ring-violet-500/50 text-zinc-800 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-600 text-sm font-medium transition-all focus:outline-none resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  id="contact-submit-btn"
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-sm shadow-md shadow-violet-600/10 transition-all hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4 text-violet-200" />
                  Open Email Application
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}
