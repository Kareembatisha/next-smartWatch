"use client";

import { useRef, useEffect, useState } from "react";
import gsap from "gsap";

export default function Contact() {
  const formRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const formElementsRef = useRef<(HTMLDivElement | null)[]>([]);

  // State for form fields
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  useEffect(() => {
    // GSAP animations
    const tl = gsap.timeline({
      defaults: { ease: "power3.out" },
    });

    // Animate title and subtitle
    tl.fromTo(
      titleRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8 }
    ).fromTo(
      subtitleRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6 },
      "-=0.4"
    );

    // Animate form elements with stagger
    tl.fromTo(
      formElementsRef.current,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.1,
      },
      "-=0.3"
    );

    // Floating animation for decorative elements
    gsap.to(".floating-circle", {
      y: 20,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }, []);

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Add your form submission logic here
    console.log("Form submitted:", formData);
  };

  return (
    <section id="contact" className="relative min-h-screen bg-linear-to-br from-gray-900 via-black to-slate-900 overflow-hidden py-20 px-4">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-blue-500/10 rounded-full floating-circle filter blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-purple-500/10 rounded-full floating-circle filter blur-3xl"></div>
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-cyan-500/5 rounded-full floating-circle filter blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-6 py-2 bg-linear-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm rounded-full border border-blue-500/30 mb-8">
            <span className="bg-linear-to-r from-blue-400 via-purple-400 to-blue-400 bg-clip-text text-transparent text-sm font-semibold tracking-widest">
              CONNECT WITH US
            </span>
          </div>

          <h1
            ref={titleRef}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 opacity-0"
          >
            <span className="bg-linear-to-r from-gray-200 via-gray-300 to-gray-200 bg-clip-text text-transparent">
              Let&apos;s Sync Your Vision
            </span>
          </h1>

          <p
            ref={subtitleRef}
            className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto opacity-0"
          >
            Have questions about our smart watches or want to explore
            partnership opportunities? Our team is ready to help you{" "}
            <span className="text-blue-400 font-semibold">stay connected</span>.
          </p>
        </div>

        {/* Contact Form */}
        <div className="bg-gray-900/50 backdrop-blur-xl rounded-3xl border border-gray-800 p-8 md:p-12 shadow-2xl">
          <form ref={formRef} onSubmit={handleSubmit} className="space-y-8">
            {/* Two Column Layout for Name & Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Name Field */}
              <div
                ref={(el) => {
                  if (el) formElementsRef.current[0] = el;
                }}
                className="opacity-0"
              >
                <label className="block text-sm font-medium text-gray-300 mb-3">
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                    Your Name
                  </span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-6 py-4 bg-gray-800/50 border border-gray-700 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all duration-300"
                  placeholder="John Smith"
                />
              </div>

              {/* Email Field */}
              <div
                ref={(el) => {
                  if (el) formElementsRef.current[1] = el;
                }}
                className="opacity-0"
              >
                <label className="block text-sm font-medium text-gray-300 mb-3">
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                    Email Address
                  </span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-6 py-4 bg-gray-800/50 border border-gray-700 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all duration-300"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            {/* Subject Field */}
            <div
              ref={(el) => {
                if (el) formElementsRef.current[2] = el;
              }}
              className="opacity-0"
            >
              <label className="block text-sm font-medium text-gray-300 mb-3">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-cyan-500 rounded-full"></span>
                  Subject
                </span>
              </label>
              <select
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                required
                className="w-full px-6 py-4 bg-gray-800/50 border border-gray-700 rounded-2xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 transition-all duration-300 appearance-none"
              >
                <option value="" disabled>
                  Select a topic
                </option>
                <option value="product-inquiry">Product Inquiry</option>
                <option value="technical-support">Technical Support</option>
                <option value="partnership">Partnership Opportunity</option>
                <option value="press">Press & Media</option>
                <option value="other">Other</option>
              </select>
            </div>

            {/* Message Field */}
            <div
              ref={(el) => {
                if (el) formElementsRef.current[3] = el;
              }}
              className="opacity-0"
            >
              <label className="block text-sm font-medium text-gray-300 mb-3">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Your Message
                </span>
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                rows={6}
                className="w-full px-6 py-4 bg-gray-800/50 border border-gray-700 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all duration-300 resize-none"
                placeholder="Tell us about your smart watch needs, questions, or ideas..."
              />
            </div>

            {/* Submit Button with Animation */}
            <div
              ref={(el) => {
                if (el) formElementsRef.current[4] = el;
              }}
              className="opacity-0 pt-4 text-center"
            >
              <button
                type="submit"
                className="group relative w-full md:w-auto px-12 py-5 bg-linear-to-r from-blue-600 to-purple-600 rounded-2xl font-bold text-lg text-white overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/30"
              >
                <span className="relative z-10 flex items-center justify-center gap-3">
                  Send Message
                  <svg
                    className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-linear-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute inset-0 bg-linear-to-r from-blue-600 to-purple-600 group-hover:animate-pulse"></div>
              </button>

              <p className="text-center text-gray-400 text-sm mt-6">
                We&apos;ll respond within 24 hours. Your connection is our
                priority.
              </p>
            </div>
          </form>
        </div>


      </div>
    </section>
  );
}
