"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";
import { motion, AnimatePresence } from "framer-motion";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    from_name: "",
    from_email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (type, message) => {
    setToast({ type, message, id: Date.now() });
    setTimeout(() => setToast(null), 5000);
  };

  // Validation
  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.from_name.trim()) {
      showToast("error", "Please enter your name");
      return;
    }
    if (!formData.from_email.trim()) {
      showToast("error", "Please enter your email");
      return;
    }
    if (!validateEmail(formData.from_email)) {
      showToast("error", "Please enter a valid email address");
      return;
    }
    if (!formData.message.trim()) {
      showToast("error", "Please enter your message");
      return;
    }
    if (formData.message.trim().length < 10) {
      showToast("error", "Message should be at least 10 characters");
      return;
    }

    sendEmail(e);
  };

  // Input focus animations - using simple className-based approach
  const [focusedField, setFocusedField] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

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
          showToast("success", "Message sent successfully! I'll get back to you soon.");
          e.target.reset();
          setFormData({ from_name: "", from_email: "", message: "" });
          setLoading(false);
        },
        (error) => {
          console.error("EmailJS Error:", error);
          showToast("error", "Something went wrong. Please try again or email me directly.");
          setLoading(false);
        }
      );
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Name Field - Enhanced */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          <label htmlFor="from_name" className="sr-only">
            Your Name
          </label>
          <input
            type="text"
            id="from_name"
            name="from_name"
            value={formData.from_name}
            onChange={handleChange}
            onFocus={() => setFocusedField("from_name")}
            onBlur={() => setFocusedField(null)}
            placeholder="Your Name"
            required
            className={`input-field transition-all duration-200 ${
              focusedField === "from_name" ? "scale-[1.02] border-[rgba(0,245,255,0.5)] shadow-[0_0_20px_rgba(0,245,255,0.15)]" : ""
            }`}
            autoComplete="name"
          />
        </motion.div>

        {/* Email Field - Enhanced */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <label htmlFor="from_email" className="sr-only">
            Your Email
          </label>
          <input
            type="email"
            id="from_email"
            name="from_email"
            value={formData.from_email}
            onChange={handleChange}
            onFocus={() => setFocusedField("from_email")}
            onBlur={() => setFocusedField(null)}
            placeholder="Your Email"
            required
            className={`input-field transition-all duration-200 ${
              focusedField === "from_email" ? "scale-[1.02] border-[rgba(0,245,255,0.5)] shadow-[0_0_20px_rgba(0,245,255,0.15)]" : ""
            }`}
            autoComplete="email"
          />
        </motion.div>

        {/* Message Field - Enhanced */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <label htmlFor="message" className="sr-only">
            Your Message
          </label>
          <textarea
            id="message"
            name="message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            onFocus={() => setFocusedField("message")}
            onBlur={() => setFocusedField(null)}
            placeholder="Your Message"
            required
            className={`input-field transition-all duration-200 ${
              focusedField === "message" ? "scale-[1.02] border-[rgba(0,245,255,0.5)] shadow-[0_0_20px_rgba(0,245,255,0.15)]" : ""
            }`}
          />
        </motion.div>

        {/* Submit Button - Enhanced */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <motion.button
            type="submit"
            disabled={loading}
            className="btn btn-primary w-full relative overflow-hidden"
            whileHover={{ scale: loading ? 1 : 1.03, y: -2 }}
            whileTap={{ scale: loading ? 1 : 0.97 }}
          >
            {/* Button shine effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              initial={{ x: "-100%" }}
              whileHover={{ x: "100%" }}
              transition={{ duration: 0.5 }}
            />
            {loading ? (
              <>
                <svg
                  className="animate-spin h-5 w-5"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Sending...
              </>
            ) : (
              "Send Message"
            )}
          </motion.button>
        </motion.div>
      </form>

      {/* Toast Notification - Enhanced with better animations */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, x: 100, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, x: 0, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, x: 100, scale: 0.8, rotate: -5 }}
            transition={{ type: "spring", damping: 25, stiffness: 400 }}
            className={`toast ${toast.type} relative overflow-hidden`}
            style={{
              background: toast.type === "success"
                ? "linear-gradient(135deg, rgba(52, 211, 153, 0.1), rgba(16, 185, 129, 0.05))"
                : "linear-gradient(135deg, rgba(248, 113, 113, 0.1), rgba(239, 68, 68, 0.05))"
            }}
          >
            {/* Animated background particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 rounded-full"
                  style={{
                    background: toast.type === "success" ? "rgba(52, 211, 153, 0.6)" : "rgba(248, 113, 113, 0.6)",
                    top: `${20 + i * 30}%`,
                    left: "-10px"
                  }}
                  animate={{ x: [0, 300 + i * 50] }}
                  transition={{
                    duration: 2 + i * 0.5,
                    repeat: Infinity,
                    ease: "linear",
                    delay: i * 0.3
                  }}
                />
              ))}
            </div>

            {/* Progress bar for auto-dismiss */}
            <motion.div
              className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-[var(--accent)] via-[var(--success)] to-[var(--accent)]"
              initial={{ width: "100%" }}
              animate={{ width: "0%" }}
              transition={{ duration: 5, ease: "linear" }}
              style={{
                backgroundSize: "200% 100%",
                animation: "shimmer 2s linear infinite"
              }}
            />

            {/* Glow effect */}
            <motion.div
              className="absolute inset-0 opacity-0"
              initial={{ opacity: 0.3 }}
              animate={{ opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{
                background: toast.type === "success"
                  ? "radial-gradient(ellipse at center, rgba(52, 211, 153, 0.2), transparent 70%)"
                  : "radial-gradient(ellipse at center, rgba(248, 113, 113, 0.2), transparent 70%)"
              }}
            />

            <div className="flex items-center gap-3 relative z-10">
              {toast.type === "success" ? (
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 300, delay: 0.1 }}
                  className="w-10 h-10 rounded-full bg-[var(--success)]/20 flex items-center justify-center border border-[var(--success)]/30"
                >
                  <motion.svg
                    className="w-5 h-5 text-[var(--success)]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </motion.svg>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 300, delay: 0.1 }}
                  className="w-10 h-10 rounded-full bg-[var(--error)]/20 flex items-center justify-center border border-[var(--error)]/30"
                >
                  <motion.svg
                    className="w-5 h-5 text-[var(--error)]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </motion.svg>
                </motion.div>
              )}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 }}
                className="flex-1"
              >
                <motion.p
                  className="text-sm font-medium"
                  style={{ color: toast.type === "success" ? "var(--success)" : "var(--error)" }}
                >
                  {toast.type === "success" ? "Success!" : "Error"}
                </motion.p>
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-xs text-[var(--text-secondary)]"
                >
                  {toast.message}
                </motion.span>
              </motion.div>
              {/* Close button */}
              <motion.button
                onClick={() => setToast(null)}
                className="p-1 hover:bg-[var(--bg-secondary)] rounded transition-colors"
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              >
                <svg className="w-4 h-4 text-[var(--text-secondary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
