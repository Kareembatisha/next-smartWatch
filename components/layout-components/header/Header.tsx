"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [showHeader, setShowHeader] = useState(false); // start hidden
  const [lastScrollY, setLastScrollY] = useState(0);

  // Show header after 1.5s on initial load
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowHeader(true);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  // Handle hide/show on scroll
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // show when scrolling up
      if (currentScrollY < lastScrollY) {
        setShowHeader(true);
      }
      // hide when scrolling down
      else if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setShowHeader(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <header
      className={`fixed top-4 left-1/2 -translate-x-1/2
      w-11/12 sm:w-2/3 md:w-3/5 lg:w-3/5 xl:w-3/5
       rounded-full shadow-lg px-6 py-3
      flex items-center justify-between z-50
      transition-all duration-500 ease-out
      ${
        showHeader
          ? "translate-y-0 opacity-100"
          : "-translate-y-32 opacity-0 pointer-events-none"
      }
      md:bg-white`}
    >
      {/* Logo on the left */}
      <div className="flex items-center">
        <div className="relative w-10 h-10 mr-3">
          {/* Replace with your actual logo component or img tag */}
          <a href="#main">
            <Image
              src="/new-logo.png"
              alt="Logo"
              fill
              className="object-contain rounded-full "
              priority
            />
          </a>
        </div>
      </div>

      {/* Desktop nav - centered with contact on right */}
      <nav className="hidden md:flex items-center gap-8 font-medium text-gray-800">
        <a href="#main" className="hover:text-blue-500 transition">
          Main
        </a>
        <a href="#problem" className="hover:text-blue-500 transition">
          Problem
        </a>
        <a href="#features" className="hover:text-blue-500 transition">
          Features
        </a>
        <a href="#lifestyle" className="hover:text-blue-500 transition">
          Life Style
        </a>
      </nav>

      {/* Contact button on the right */}
      <div className="hidden md:flex">
        <a
          href="#contact"
          className="bg-blue-500 text-white px-4 py-2 rounded-full hover:bg-blue-600 transition font-medium"
        >
          Contact
        </a>
      </div>

      {/* Mobile toggle - now on the right side */}
      <button
        className="md:hidden w-10 h-10 bg-white/90  rounded-full
        flex items-center justify-center shadow-lg
        transition-transform hover:scale-110"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? "✕" : "☰"}
      </button>

      {/* Mobile menu */}
      <nav
        className={`absolute top-full left-1/2 -translate-x-1/2 mt-3
        w-11/12 bg-white rounded-lg shadow-md
        flex flex-col items-center gap-3 p-4 md:hidden
        transition-all duration-300
        ${
          isOpen
            ? "opacity-100 scale-100"
            : "opacity-0 scale-95 pointer-events-none"
        }`}
      >
        {["main", "problem", "features", "lifestyle", "contact"].map((item) => (
          <a
            key={item}
            href={`#${item}`}
            onClick={() => setIsOpen(false)}
            className={`transition ${
              item === "contact"
                ? "bg-blue-500 text-white px-4 py-2 rounded-full"
                : "hover:text-blue-500"
            }`}
          >
            {item.charAt(0).toUpperCase() + item.slice(1)}
          </a>
        ))}
      </nav>
    </header>
  );
}
