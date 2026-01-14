import React from "react";
import {
  FaTwitter,
  FaFacebookF,
  FaGithub,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaApple,
  FaGooglePlay,
} from "react-icons/fa";

const EcoScanFooter = () => {
  return (
    <footer className="bg-[#1E293B] text-white">

      {/* TOP FOOTER */}
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 pt-16 pb-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">

          {/* BRAND */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                <span className="font-bold text-lg">♻</span>
              </div>
              <h3 className="text-xl font-semibold">EcoScan</h3>
            </div>

            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Making recycling smarter and more accessible with AI-powered waste
              identification and comprehensive recycling guidance for a cleaner,
              sustainable future.
            </p>

            {/* SOCIAL ICONS */}
            <div className="flex gap-4 pt-2">
              {[FaTwitter, FaFacebookF, FaGithub, FaLinkedinIn].map(
                (Icon, i) => (
                  <a
                    key={i}
                    className="w-9 h-9 rounded-full flex items-center justify-center
                    bg-slate-800 text-gray-400 hover:bg-green-500 hover:text-white
                    transition-all duration-300 cursor-pointer"
                  >
                    <Icon size={14} />
                  </a>
                )
              )}
            </div>
          </div>

          {/* QUICK LINKS + SERVICES */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-8">

              {/* QUICK LINKS */}
              <div>
                <h4 className="text-sm font-semibold mb-5">Quick Links</h4>
                <ul className="space-y-3 text-sm text-gray-400">
                  {[
                    "Home",
                    "About Us",
                    "How it Works",
                    "Recycling Guide",
                    "Find Centers",
                    "Contact",
                  ].map((item, i) => (
                    <li
                      key={i}
                      className="hover:text-green-500 transition cursor-pointer"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* SERVICES */}
              <div>
                <h4 className="text-sm font-semibold mb-5">Services</h4>
                <ul className="space-y-3 text-sm text-gray-400">
                  {[
                    "AI Item Scanning",
                    "Waste Classification",
                    "Center Locator",
                    "Educational Resources",
                    "Community Programs",
                    "Business Solutions",
                  ].map((item, i) => (
                    <li
                      key={i}
                      className="hover:text-green-500 transition cursor-pointer"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </div>

          {/* STAY CONNECTED */}
          <div className="lg:col-span-3 lg:pl-10">
            <h4 className="text-sm font-semibold mb-5">Stay Connected</h4>

            <div className="space-y-4 text-sm text-gray-400">
              <div className="flex gap-3">
                <FaMapMarkerAlt className="text-green-500 mt-1" />
                <p>
                  123 Eco Street, Green Valley <br />
                  Mumbai, Maharashtra 400001
                </p>
              </div>

              <div className="flex gap-3">
                <FaPhoneAlt className="text-green-500 mt-1" />
                <p>+91 98765 43210</p>
              </div>

              <div className="flex gap-3">
                <FaEnvelope className="text-green-500 mt-1" />
                <p>contact@ecoscan.com</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* APP DOWNLOAD */}
      <div className="border-t border-slate-700">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-10 text-center">
          <p className="text-gray-400 text-sm mb-6">
            Download our mobile app for better experience
          </p>

          <div className="flex justify-center gap-6">
            <div className="flex items-center gap-3 bg-black px-4 py-2 rounded-lg cursor-pointer hover:bg-slate-800 transition">
              <FaApple size={22} />
              <div className="text-left">
                <p className="text-[10px] text-gray-400">Download on the</p>
                <p className="text-sm font-semibold">App Store</p>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-black px-4 py-2 rounded-lg cursor-pointer hover:bg-slate-800 transition">
              <FaGooglePlay size={18} />
              <div className="text-left">
                <p className="text-[10px] text-gray-400">Get it on</p>
                <p className="text-sm font-semibold">Google Play</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-slate-700">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-6 flex flex-col lg:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">
            © 2025 EcoScan. All rights reserved. Building a sustainable future together.
          </p>

          <div className="flex gap-6 text-xs text-gray-500">
            {["Privacy Policy", "Terms of Service", "Cookie Policy", "Sitemap"].map(
              (item, i) => (
                <span
                  key={i}
                  className="hover:text-green-500 transition cursor-pointer"
                >
                  {item}
                </span>
              )
            )}
          </div>
        </div>
      </div>

    </footer>
  );
};

export default EcoScanFooter;
