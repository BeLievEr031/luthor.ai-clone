import React from "react";

const LutherFooter = () => {
  return (
    <footer className="w-full bg-[#1F261C] text-white">
      {/* Logos Row */}
      <section className="bg-[#F4FBF2] py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm text-gray-700 mb-8">
            Join thousands of advisors already growing with Reviewgate.
          </p>

          <div className="flex flex-wrap justify-center items-center gap-12 text-2xl font-serif text-gray-900">
            <span>Sunset.</span>
            <span className="tracking-widest">ENCORE</span>
            <span>repool</span>
            <span className="flex items-center gap-2">
              <span className="text-lg">CRESCENDO</span>
              <span className="text-xs tracking-wide">
                RETIREMENT PLAN ADVISORS
              </span>
            </span>
          </div>
        </div>
      </section>

      {/* Main Footer */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-4 gap-16">
          {/* Left Brand */}
          <div className="lg:col-span-1">
            <h2 className="font-serif text-4xl leading-tight mb-6">
              Compliance built for the modern advisor.
            </h2>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="text-[#9CFF7A] text-xs uppercase tracking-widest mb-6">
              Solutions
            </h4>
            <ul className="space-y-4 text-sm">
              <li>RIA Compliance</li>
              <li>AI Marketing Review</li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-[#9CFF7A] text-xs uppercase tracking-widest mb-6">
              Company
            </h4>
            <ul className="space-y-4 text-sm">
              <li>Case Studies</li>
              <li>Resources</li>
              <li>Guides</li>
              <li>Security & Compliance</li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-[#9CFF7A] text-xs uppercase tracking-widest mb-6">
              Social
            </h4>
            <ul className="space-y-4 text-sm">
              <li>LinkedIn</li>
              <li>X (Twitter)</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/70">
          {/* Left */}
          <div className="flex items-center gap-3">
            <span className="text-white font-semibold">✳ Reviewgate</span>
            <span>© 2026 Reviewgate, Inc. All rights reserved.</span>
          </div>

          {/* Right */}
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white">
              Security & Trust
            </a>
            <a href="#" className="hover:text-white">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white">
              Terms and Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default LutherFooter;
