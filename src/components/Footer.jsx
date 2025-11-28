import React from "react";

const EcoScanFooter = () => {
  return (
    <footer className="bg-slate-800 text-white pt-16">
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* BRAND SECTION */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 bg-green-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">♻</span>
              </div>
              <h2 className="text-xl font-semibold">EcoScan</h2>
            </div>

            <p className="text-gray-300 text-sm leading-relaxed">
              Making recycling smarter with AI-powered waste identification and 
              complete recycling guidance for a sustainable future.
            </p>

            {/* SOCIALS */}
            <div className="flex space-x-4">
              {["twitter", "facebook", "github", "linkedin"].map((social, i) => (
                <a
                  key={i}
                  href="#"
                  className="text-gray-400 hover:text-green-500 transition"
                >
                  <div className="w-5 h-5 bg-transparent">{/* SVG ICON */}</div>
                </a>
              ))}
            </div>
          </div>

{/* Quick Links + Services (SIDE BY SIDE ON MOBILE) */}
<div className="col-span-1 md:col-span-2 lg:col-span-1">
  <div className="grid grid-cols-2 gap-10">

    {/* Quick Links */}
    <div>
      <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
      <ul className="space-y-2 text-sm">
        <li><a className="text-gray-300 hover:text-green-500">Home</a></li>
        <li><a className="text-gray-300 hover:text-green-500">About Us</a></li>
        <li><a className="text-gray-300 hover:text-green-500">How it Works</a></li>
        <li><a className="text-gray-300 hover:text-green-500">Recycling Guide</a></li>
        <li><a className="text-gray-300 hover:text-green-500">Find Centers</a></li>
        <li><a className="text-gray-300 hover:text-green-500">Contact</a></li>
      </ul>
    </div>

    {/* Services */}
    <div>
      <h3 className="text-lg font-semibold mb-4">Services</h3>
      <ul className="space-y-2 text-sm">
        <li><a className="text-gray-300 hover:text-green-500">AI Item Scanning</a></li>
        <li><a className="text-gray-300 hover:text-green-500">Waste Classification</a></li>
        <li><a className="text-gray-300 hover:text-green-500">Center Locator</a></li>
        <li><a className="text-gray-300 hover:text-green-500">Educational Resources</a></li>
        <li><a className="text-gray-300 hover:text-green-500">Community Programs</a></li>
        <li><a className="text-gray-300 hover:text-green-500">Business Solutions</a></li>
      </ul>
    </div>

  </div>
</div>


          {/* STAY CONNECTED */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Stay Connected</h3>
            <div className="space-y-5 text-sm text-gray-300">

              <div className="flex space-x-3">
                <span className="text-green-500 mt-1">📍</span>
                <p>123 Eco Street, Green Valley<br />Mumbai, Maharashtra 400001</p>
              </div>

              <div className="flex space-x-3">
                <span className="text-green-500 mt-1">📞</span>
                <p>+91 98765 43210</p>
              </div>

              <div className="flex space-x-3">
                <span className="text-green-500 mt-1">✉️</span>
                <p>contact@ecoscan.com</p>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* APP DOWNLOAD SECTION */}
      <div className="border-t border-gray-700 mt-14">
        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="text-center">
            <p className="text-gray-300 text-sm mb-6">
              Download our mobile app for a better experience
            </p>

            {/* Row on ALL screens */}
            <div className="flex items-center justify-center space-x-4">

              {/* App Store */}
              <a className="flex items-center bg-black px-4 py-2 rounded-lg hover:bg-gray-800 transition">
                <div className="text-white text-2xl mr-3"></div>
                <div className="text-left">
                  <p className="text-xs text-gray-300">Download on the</p>
                  <p className="text-sm font-semibold">App Store</p>
                </div>
              </a>

              {/* Google Play */}
              <a className="flex items-center bg-black px-4 py-2 rounded-lg hover:bg-gray-800 transition">
                <div className="text-white text-xl mr-3">▶</div>
                <div className="text-left">
                  <p className="text-xs text-gray-300">Get it on</p>
                  <p className="text-sm font-semibold">Google Play</p>
                </div>
              </a>

            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM FOOTER */}
      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
          
          <p className="text-sm text-gray-400 text-center lg:text-left">
            © 2025 EcoScan. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-6 text-sm text-gray-400">
            {["Privacy Policy", "Terms of Service", "Cookie Policy", "Sitemap"].map((item, i) => (
              <a key={i} className="hover:text-green-500 transition">{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default EcoScanFooter;
