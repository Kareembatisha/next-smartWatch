import { RefObject } from "react";

interface SmartWatchUsecaseStaticProps {
  refs: {
    containerRef: RefObject<HTMLDivElement | null>;
    headerRef: RefObject<HTMLDivElement | null>;
    ctaRef: RefObject<HTMLDivElement | null>;
    sectionRefs: RefObject<HTMLDivElement | null>[];
  };
}

export default function SmartWatchUsecaseStatic({
  refs,
}: SmartWatchUsecaseStaticProps) {
  // Smart watch specific section data
  const sections = [
    {
      title: "Health & Fitness Tracking",
      description:
        "Monitor your heart rate, track workouts, and analyze sleep patterns with precision. Our advanced sensors provide real-time health insights to help you achieve your wellness goals.",
      image: "/feature_1.webp",
      accentColor: "from-emerald-500 to-cyan-600",
    },
    {
      title: "Always-On Display",
      description:
        "Glance at notifications, time, and health stats without lifting your wrist. The brilliant AMOLED display is energy-efficient and visible even in direct sunlight.",
      image: "/feature_2.webp",
      accentColor: "from-blue-500 to-indigo-600",
    },
    {
      title: "Smart Notifications",
      description:
        "Stay connected without your phone. Receive calls, messages, and app alerts directly on your wrist. Quick replies and voice commands keep you productive on the go.",
      image: "/feature_3.webp",
      accentColor: "from-violet-500 to-purple-600",
    },
    {
      title: "5-Day Battery Life",
      description:
        "Wear it for days without charging. Advanced power management and rapid charging give you up to 5 days of typical use or 12 hours of GPS tracking on a single charge.",
      image: "/feature_4.webp",
      accentColor: "from-amber-500 to-orange-600",
    },
  ];

  return (
    <div
      id="features"
      ref={refs.containerRef}
      className="min-h-screen bg-linear-to-b from-gray-50 to-gray-100 py-30 overflow-hidden"
    >
      {/* Header */}
      <div
        ref={refs.headerRef}
        className="container mx-auto px-4 sm:px-6 lg:px-8 mb-16"
      >
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            SmartWatch{" "}
            <span className="bg-linear-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
              Features & Capabilities
            </span>
          </h2>
          <p className="text-lg text-gray-600 mb-6">
            Discover the future of wearable technology. Each section reveals how
            our smartwatch seamlessly integrates into your daily life with
            powerful features and elegant design.
          </p>

          {/* Animated gradient line */}
          <div className="relative h-1 w-64 mx-auto mb-8 overflow-hidden rounded-full">
            <div className="glow-effect absolute inset-0 bg-linear-to-r from-transparent via-emerald-500 to-transparent opacity-50"></div>
          </div>

          {/* Tech Specs Badge */}
          <div className="inline-flex items-center mt-6 px-4 py-2 rounded-full bg-linear-to-r from-gray-800 to-gray-900 text-white text-sm font-medium transform hover:scale-105 transition-transform duration-300">
            <svg
              className="w-4 h-4 mr-2"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z"
                clipRule="evenodd"
              />
            </svg>
            Tech Specs: AMOLED Display • 5ATM Water Resistance • 5-Day Battery
          </div>
        </div>
      </div>

      {/* Sections */}
      <div className="space-y-24">
        {sections.map((section, index) => (
          <div
            key={index}
            ref={(el) => {
              refs.sectionRefs[index] = { current: el };
            }}
            className="container mx-auto px-4 sm:px-6 lg:px-8"
          >
            <div
              className={`
              flex flex-col lg:flex-row items-center justify-between gap-12
              ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"}
            `}
            >
              {/* Image Container */}
              <div className="lg:w-1/2 w-full section-image">
                <div className="relative group">
                  {/* Animated Glow Effect */}
                  <div
                    className={`
                    glow-effect absolute -inset-2 rounded-3xl blur-xl opacity-20 group-hover:opacity-40 
                    transition duration-1000 bg-linear-to-r ${
                      section.accentColor
                    }
                    ${index % 2 === 0 ? "rotate-2" : "-rotate-2"}
                  `}
                  ></div>

                  {/* Main Image Container with Watch Frame */}
                  <div className="relative overflow-hidden rounded-2xl shadow-2xl bg-linear-to-br from-gray-900 to-black transform hover:shadow-3xl transition-shadow duration-500">
                    <img
                      src={section.image}
                      alt={section.title}
                      className="w-full h-100 object-cover transform group-hover:scale-[1.02] transition-transform duration-700"
                    />

                    {/* Smart Watch Bezel Effect */}
                    <div className="absolute inset-4 rounded-xl border-2 border-gray-700/50 pointer-events-none"></div>

                    {/* Animated Digital Crown */}
                    <div
                      className={`digital-crown absolute right-4 top-1/2 transform -translate-y-1/2 w-8 h-16 rounded-full bg-linear-to-b ${section.accentColor} opacity-80 group-hover:opacity-100 transition-opacity duration-300`}
                    ></div>

                    {/* Floating Feature Badge */}
                    <div
                      className={`feature-badge absolute top-6 ${
                        index % 2 === 0 ? "left-6" : "right-6"
                      }`}
                    >
                      <span
                        className={`
                        px-4 py-2 rounded-full text-white font-semibold text-sm
                        bg-linear-to-r ${section.accentColor} shadow-lg backdrop-blur-sm
                        flex items-center transform hover:scale-105 transition-transform duration-300
                      `}
                      >
                        <svg
                          className="w-4 h-4 mr-2"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        Feature {index + 1}
                      </span>
                    </div>

                    {/* Pulsing Activity Ring */}
                    <div className="absolute bottom-6 left-6 w-16 h-16">
                      <div className="absolute inset-0 border-2 border-emerald-500/30 rounded-full animate-ping"></div>
                      <div className="absolute inset-2 border-2 border-emerald-500/50 rounded-full"></div>
                    </div>
                  </div>

                  {/* Decorative Watch Band Elements with Floating Animation */}
                  <div
                    className={`decorative-element absolute -bottom-3 -right-3 w-20 h-8 rounded-full bg-linear-to-r ${section.accentColor} opacity-20`}
                  ></div>
                  <div
                    className={`decorative-element absolute -top-3 -left-3 w-16 h-6 rounded-full bg-linear-to-r ${section.accentColor} opacity-20`}
                  ></div>
                </div>
              </div>

              {/* Text Content */}
              <div
                className={`lg:w-1/2 w-full section-text ${
                  index % 2 === 0 ? "lg:pl-12" : "lg:pr-12"
                }`}
              >
                <div className="max-w-lg">
                  {/* Feature Icon and Number */}
                  <div className="flex items-center mb-6">
                    <div
                      className={`w-12 h-12 rounded-xl bg-linear-to-r ${section.accentColor} flex items-center justify-center mr-4 shadow-lg transform hover:rotate-12 transition-transform duration-300`}
                    >
                      {index === 0 && (
                        <svg
                          className="w-6 h-6 text-white"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                            clipRule="evenodd"
                          />
                        </svg>
                      )}
                      {index === 1 && (
                        <svg
                          className="w-6 h-6 text-white"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" />
                        </svg>
                      )}
                      {index === 2 && (
                        <svg
                          className="w-6 h-6 text-white"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                          <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                        </svg>
                      )}
                      {index === 3 && (
                        <svg
                          className="w-6 h-6 text-white"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z"
                            clipRule="evenodd"
                          />
                        </svg>
                      )}
                      {index === 4 && (
                        <svg
                          className="w-6 h-6 text-white"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M5.5 16a3.5 3.5 0 01-.369-6.98 4 4 0 117.753-1.977A4.5 4.5 0 1113.5 16h-8z" />
                        </svg>
                      )}
                      {index === 5 && (
                        <svg
                          className="w-6 h-6 text-white"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M4 2a2 2 0 00-2 2v11a3 3 0 106 0V4a2 2 0 00-2-2H4zm1 14a1 1 0 100-2 1 1 0 000 2zm5-1.757l4.9-4.9a2 2 0 000-2.828L13.485 5.1a2 2 0 00-2.828 0L10 5.757v8.486zM16 18H9.071l6-6H16a2 2 0 012 2v2a2 2 0 01-2 2z"
                            clipRule="evenodd"
                          />
                        </svg>
                      )}
                    </div>
                    <div className="flex-1 h-px bg-linear-to-r from-gray-300 to-transparent"></div>
                    <span className="ml-4 text-sm font-semibold text-gray-500">
                      FEATURE {index + 1}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                    {section.title}
                  </h3>

                  {/* Description */}
                  <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                    {section.description}
                  </p>

                  {/* Feature Highlights */}
                  <div className="key-benefits bg-linear-to-br from-gray-50 to-white rounded-xl p-6 mb-8 border border-gray-200 transform hover:shadow-lg transition-shadow duration-300">
                    <h4 className="font-semibold text-gray-800 mb-3 flex items-center">
                      <svg
                        className="w-5 h-5 mr-2 text-emerald-500"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Key Benefits
                    </h4>
                    <ul className="space-y-3">
                      {[
                        "Real-time monitoring & alerts",
                        "Seamless smartphone integration",
                        "Personalized insights & reports",
                        "24/7 tracking & analysis",
                      ].map((benefit, i) => (
                        <li
                          key={i}
                          className="flex items-center text-gray-700 group cursor-pointer"
                        >
                          <div
                            className={`w-2 h-2 rounded-full bg-linear-to-r ${section.accentColor} mr-3 transform group-hover:scale-150 transition-transform duration-200`}
                          ></div>
                          <span className="group-hover:text-gray-900 transition-colors duration-200">
                            {benefit}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Compatibility Badge */}
                  <div className="flex items-center mb-8">
                    <span className="text-sm font-medium text-gray-500 mr-4">
                      Compatible with:
                    </span>
                    <div className="flex space-x-2">
                      {["iOS", "Android", "WearOS", "HarmonyOS"].map((os) => (
                        <span
                          key={os}
                          className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium transform hover:scale-105 transition-transform duration-200"
                        >
                          {os}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CTA Button */}
                  <button
                    className={`
                    cta-button group px-8 py-3 rounded-xl font-semibold text-white
                    bg-linear-to-r ${section.accentColor}
                    hover:shadow-xl transform hover:-translate-y-1 hover:scale-105
                    transition-all duration-300 flex items-center relative overflow-hidden
                  `}
                  >
                    {/* Button shine effect */}
                    <div className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/20 to-transparent group-hover:translate-x-full transition-transform duration-1000"></div>
                    <span className="relative">Explore Feature</span>
                    <svg
                      className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform duration-300 relative"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
