import React, { useState } from "react";


import {
  Send,
  Phone,
  MapPin,
  Mail,
  Github,
  Linkedin,
  Instagram,
  Twitter,
  ExternalLink,
} from "lucide-react";

export default function Contact() {
  const XLogo = ({ className }) => (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
    </svg>
  );
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    let tempErrors = {};
    let isValid = true;

    if (!formData.name.trim()) {
      tempErrors.name = "Name is required";
      isValid = false;
    }

    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Email is invalid";
      isValid = false;
    }

    if (!formData.subject.trim()) {
      tempErrors.subject = "Subject is required";
      isValid = false;
    }

    if (!formData.message.trim()) {
      tempErrors.message = "Message is required";
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setStatus(null);

    // Create FormData for Web3Forms
    const form = new FormData();
    form.append("access_key", import.meta.env.VITE_WEB3_KEY); // Your Access Key
    form.append("name", formData.name);
    form.append("email", formData.email);
    form.append("subject", formData.subject);
    form.append("message", formData.message);
    form.append("botcheck", ""); // Anti-spam hidden field

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: form,
      });

      const result = await response.json();

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
        setErrors({});
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    // Reduced py-20 to py-12 to help content fit on screen without scrolling
    <section
      id="contact"
      className="py-12 bg-[#04081A] text-white min-h-screen relative overflow-hidden"
    >
      {/* Background Gradients */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container relative z-10 max-w-6xl px-6 mx-auto">
        <div className="grid items-start gap-16 lg:grid-cols-2">
          {/* Left Column: Contact Info */}
          <div className="space-y-10">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 mt-6 mb-6 text-sm font-medium text-blue-300 border rounded-full bg-blue-500/10 border-blue-500/20">
                <span className="relative flex w-2 h-2 mr-1">
                  <span className="absolute inline-flex w-full h-full bg-blue-400 rounded-full opacity-75 animate-ping"></span>
                  <span className="relative inline-flex w-2 h-2 bg-blue-500 rounded-full"></span>
                </span>
                Available for Work
              </div>

              <h2 className="mb-6 text-4xl font-bold leading-tight md:text-5xl">
                Let's{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-purple-500">
                  Connect
                </span>
              </h2>
              <p className="text-lg leading-relaxed text-gray-400">
                Whether you have a project in mind, a bug to fix, or just want
                to discuss the future of AI (or why CSS centering is hard), I'm
                all ears.
              </p>
              <p className="mt-2 text-sm italic text-gray-500">
                *I promise not to leave you on 'read' like a bad async
                function.*
              </p>
            </div>

            <div className="space-y-6">
              {/* Email */}
              <div className="flex items-start gap-4 p-4 transition-colors border rounded-xl bg-white/5 border-white/10 hover:border-teal-500/30 group">
                <div className="p-3 transition-colors rounded-lg bg-teal-500/10 group-hover:bg-teal-500/20">
                  <Mail className="w-6 h-6 text-teal-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Email</h3>
                  <a
                    href="mailto:princethummar199@gmail.com"
                    className="text-gray-400 transition-colors hover:text-teal-300"
                  >
                    princethummar199@gmail.com
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4 p-4 transition-colors border rounded-xl bg-white/5 border-white/10 hover:border-purple-500/30 group">
                <div className="p-3 transition-colors rounded-lg bg-purple-500/10 group-hover:bg-purple-500/20">
                  <Phone className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Phone</h3>
                  <a
                    href="tel:+917016414810"
                    className="text-gray-400 transition-colors hover:text-purple-300"
                  >
                    +91 70164 14810
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-4 p-4 transition-colors border rounded-xl bg-white/5 border-white/10 hover:border-blue-500/30 group">
                <div className="p-3 transition-colors rounded-lg bg-blue-500/10 group-hover:bg-blue-500/20">
                  <MapPin className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Location</h3>
                  <p className="text-gray-400">Ahmedabad, Gujarat, India</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Form & Socials Wrapper */}
          <div className="mt-12">
            {/* Contact Form Box */}
            <div className="relative p-8 border shadow-2xl bg-white/5 backdrop-blur-xl border-white/10 rounded-2xl">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Send className="w-24 h-24 rotate-[-45deg]" />
              </div>

              <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400">
                      Your Name
                    </label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      className={`w-full px-4 py-3 rounded-lg bg-[#04081A]/50 border ${
                        errors.name ? "border-red-500" : "border-gray-700"
                      } focus:border-teal-500 focus:ring-1 focus:ring-teal-500 outline-none transition-all placeholder:text-gray-600`}
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                    />
                    {errors.name && (
                      <p className="text-xs text-red-400">{errors.name}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="john@example.com"
                      className={`w-full px-4 py-3 rounded-lg bg-[#04081A]/50 border ${
                        errors.email ? "border-red-500" : "border-gray-700"
                      } focus:border-teal-500 focus:ring-1 focus:ring-teal-500 outline-none transition-all placeholder:text-gray-600`}
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                    />
                    {errors.email && (
                      <p className="text-xs text-red-400">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">
                    Subject
                  </label>
                  <input
                    type="text"
                    placeholder="Project Collaboration / Freelance / Just Saying Hi"
                    className={`w-full px-4 py-3 rounded-lg bg-[#04081A]/50 border ${
                      errors.subject ? "border-red-500" : "border-gray-700"
                    } focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all placeholder:text-gray-600`}
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                  />
                  {errors.subject && (
                    <p className="text-xs text-red-400">{errors.subject}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">
                    Message
                  </label>
                  <textarea
                    placeholder="Tell me about your project..."
                    rows="4"
                    className={`w-full px-4 py-3 rounded-lg bg-[#04081A]/50 border ${
                      errors.message ? "border-red-500" : "border-gray-700"
                    } focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all resize-none placeholder:text-gray-600 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden`}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                  ></textarea>
                  {errors.message && (
                    <p className="text-xs text-red-400">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-teal-500 to-purple-600 text-white font-semibold py-3.5 rounded-lg flex items-center justify-center gap-2 hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-purple-500/20"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 rounded-full border-white/30 border-t-white animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>

                {status === "success" && (
                  <div className="p-3 text-sm text-center text-green-400 border rounded-lg bg-green-500/10 border-green-500/20 animate-fade-in">
                    Message sent successfully! I'll get back to you soon.
                  </div>
                )}
                {status === "error" && (
                  <div className="p-3 text-sm text-center text-red-400 border rounded-lg bg-red-500/10 border-red-500/20 animate-fade-in">
                    Oops! Something went wrong. Please try again.
                  </div>
                )}
              </form>
            </div>

            {/* Social Links Outside Form - Right Aligned */}
            <div className="flex justify-center gap-4 mt-8">
              <a
                href="https://www.linkedin.com/in/prince-thummar-a74aa827a/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex items-center gap-2 text-gray-400 transition-colors hover:text-[#0077b5] group"
              >
                <div className="p-2 transition-colors rounded-lg bg-white/5 group-hover:bg-[#0077b5]/10">
                  <Linkedin className="w-5 h-5" />
                </div>
              </a>

              {/* GitHub */}
              <a
                href="https://github.com/princethummar1"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex items-center gap-2 text-gray-400 transition-colors hover:text-white group"
              >
                <div className="p-2 transition-colors rounded-lg bg-white/5 group-hover:bg-white/10">
                  <Github className="w-5 h-5" />
                </div>
              </a>

              {/* Instagram */}
              <a
                href="https://instagram.com/prince._thummar"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex items-center gap-2 text-gray-400 group"
              >
                <div className="p-2 transition-all rounded-lg bg-white/5 group-hover:bg-gradient-to-r group-hover:from-pink-500 group-hover:to-purple-500 group-hover:text-white">
                  <Instagram className="w-5 h-5" />
                </div>
              </a>

              {/* Twitter Button – blue glow hover */}
              <a
                href="https://x.com/princethummar22"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (formerly Twitter)"
                className="flex items-center gap-2 text-gray-400 group"
              >
                <div className="p-2 transition-all rounded-lg bg-black/5 group-hover:bg-white/10 group-hover:text-white group-aria-expanded:hover:scale-75">
                  <XLogo className="w-5 h-5" />
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
