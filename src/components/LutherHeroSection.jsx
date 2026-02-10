import React from "react";

const LutherHeroSection = () => {
  return (
    <section className="w-full bg-gradient-to-br from-[#F3FBEF] via-[#E9F7E4] to-[#DFF2DA]">
      {/* NAVBAR */}
      <div className="bg-[#1F261C]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="text-white font-semibold text-xl">✳ Reviewgate</div>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-8 text-white/90">
            <a href="#" className="hover:text-white">
              Solutions
            </a>
            <a href="#" className="hover:text-white">
              Case Studies
            </a>
            <a href="#" className="hover:text-white">
              Security & Compliance
            </a>
          </div>

          {/* CTA */}
          <button className="bg-[#9CFF7A] text-black px-5 py-2 rounded-lg font-semibold hover:bg-[#8AEB69] transition">
            Book a demo
          </button>
        </div>
      </div>

      {/* HERO */}
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          {/* LEFT CONTENT */}
          <div>
            <h1 className="text-5xl md:text-6xl font-serif text-gray-900 leading-tight mb-6">
              Stay compliant.
              <br />
              Win clients.
              <br />
              <span className="italic">Grow your RIA.</span>
            </h1>

            <p className="text-lg text-gray-700 max-w-xl mb-8">
              For small and growing advisors: compliance that’s automated,
              simple, and audit-ready.
            </p>

            <button className="bg-[#9CFF7A] text-black px-6 py-3 rounded-lg font-semibold hover:bg-[#8AEB69] transition">
              Book a demo
            </button>

            {/* Trusted by */}
            <div className="mt-16">
              <p className="text-xs uppercase tracking-wider text-gray-600 mb-4">
                Trusted by thousands of advisors
              </p>
              <div className="flex flex-wrap items-center gap-10 text-gray-700 font-semibold">
                <span>Sunset.</span>
                <span>ENCORE</span>
                <span>repool</span>
                <span>CRESCENDO</span>
              </div>
            </div>
          </div>

          {/* RIGHT UI GRID (FIXED) */}
          <div className="hidden lg:flex justify-end">
            <div className="w-[520px] grid grid-cols-2 gap-6">
              {/* Card 1 — Catch & Fix */}
              <Card>
                <Badge label="Catch & Fix" />
                <h4 className="font-semibold mb-2">Email Monitoring Alert</h4>
                <p className="text-sm mb-2">
                  Flagged: "Let's take this offline"
                </p>
                <div className="space-y-1 text-xs text-green-700">
                  <div>✓ Quarantined</div>
                  <div>✓ CCO notified</div>
                  <div>✓ Review link sent</div>
                </div>
              </Card>

              {/* Card 2 — Compliance Ready */}
              <Card>
                <Badge label="Compliance Ready" />
                <h4 className="font-semibold mb-3">
                  Communications Monitoring
                </h4>
                <ul className="text-sm space-y-2">
                  <li>Email — 847 scanned</li>
                  <li>Social — 124 posts</li>
                  <li>Website — 7 pages</li>
                </ul>
                <div className="mt-3 text-green-600 text-sm font-semibold">
                  ✓ 0 flags this month
                </div>
              </Card>

              {/* Card 3 — AI Review */}
              <Card>
                <Badge label="Monitor & Review" />
                <h4 className="font-semibold mb-2">✨ AI Review</h4>
                <p className="text-sm text-gray-700">
                  This statement uses superlative language without supporting
                  data.
                </p>
                <div className="mt-3 p-3 bg-green-50 border-l-4 border-green-500 text-xs">
                  Suggested replacement included.
                </div>
              </Card>

              {/* Card 4 — Automate Everything */}
              <Card>
                <Badge label="Automate Everything" />
                <h4 className="font-semibold mb-2">ADV Delivery</h4>
                <div className="text-sm mb-3">Status: 245 of 247</div>
                <div className="flex gap-2 text-xs">
                  <Stat label="Delivered" value="245" />
                  <Stat label="Acknowledged" value="223" />
                  <Stat label="Pending" value="2" />
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ================= Reusable UI Bits ================= */

const Card = ({ children }) => (
  <div className="bg-white rounded-xl shadow-xl p-5 border border-gray-100">
    {children}
  </div>
);

const Badge = ({ label }) => (
  <span className="inline-block text-[10px] uppercase tracking-wide bg-gray-900 text-white px-2 py-1 rounded mb-2">
    {label}
  </span>
);

const Stat = ({ label, value }) => (
  <div className="bg-gray-50 rounded-lg px-3 py-2">
    <div className="font-semibold text-sm">{value}</div>
    <div className="text-[10px] text-gray-500">{label}</div>
  </div>
);

export default LutherHeroSection;
