"use client";

import Image from "next/image";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              {/* Logo */}
              <div className="relative w-11 h-10">
                <Image
                  src="/new-logo.png"
                  alt="Logo"
                  fill
                  className="object-contain rounded-full"
                  sizes="40px"
                />
              </div>
             
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Building amazing experiences for our users. Join our community and
              stay updated with the latest features.
            </p>
            {/* Social Icons - Stack on mobile, inline on larger screens */}
            <div className="flex space-x-4 pt-2">
              {["twitter", "github", "linkedin", "discord"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors duration-200 hover:scale-110"
                  aria-label={social}
                >
                  <div className="h-8 w-8 flex items-center justify-center rounded-full bg-gray-800 hover:bg-gray-700">
                    <span className="text-sm font-medium capitalize">
                      {social.charAt(0)}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links - Full width on mobile, half on tablet, quarter on desktop */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {["Home", "About", "Services", "Pricing", "Contact"].map(
                (link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-white transition-colors text-sm md:text-base hover:pl-2 duration-200 block"
                    >
                      {link}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Resources</h3>
            <ul className="space-y-3">
              {["Documentation", "Tutorials", "Blog", "Support", "API"].map(
                (resource) => (
                  <li key={resource}>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-white transition-colors text-sm md:text-base hover:pl-2 duration-200 block"
                    >
                      {resource}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Newsletter - Full width on mobile, spans 2 cols on medium screens */}
          <div className="lg:col-span-1 md:col-span-2">
            <h3 className="text-lg font-semibold mb-4">Stay Updated</h3>
            <p className="text-gray-400 text-sm mb-4">
              Subscribe to our newsletter for the latest updates.
            </p>
            <form className="space-y-3">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none text-white text-sm"
                />
                <button
                  type="submit"
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200 font-medium text-sm whitespace-nowrap"
                >
                  Subscribe
                </button>
              </div>
              <p className="text-xs text-gray-500">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </form>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 my-8"></div>

        {/* Bottom Footer - Stack on mobile, row on larger screens */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-gray-500 text-sm text-center md:text-left">
            © {currentYear} YourBrand. All rights reserved.
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <a
              href="#"
              className="text-gray-500 hover:text-white transition-colors duration-200"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-gray-500 hover:text-white transition-colors duration-200"
            >
              Terms of Service
            </a>
            <a
              href="#"
              className="text-gray-500 hover:text-white transition-colors duration-200"
            >
              Cookie Policy
            </a>
            <a
              href="#"
              className="text-gray-500 hover:text-white transition-colors duration-200"
            >
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
