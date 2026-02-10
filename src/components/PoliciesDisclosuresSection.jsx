import React from "react";

const PoliciesAndDisclosures = () => {
  return (
    <section className="w-full bg-white py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start border rounded-2xl p-12">

          {/* LEFT COLUMN — POLICIES */}
          <div className="space-y-10">
            {/* Icon */}
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 text-xl">
              🏛️
            </div>

            <div>
              <h3 className="font-serif text-3xl md:text-4xl text-gray-900 mb-4">
                Every policy you need, ready to use
              </h3>
              <p className="text-gray-700 text-lg max-w-lg">
                Extensive library of policy templates covering everything from
                Code of Ethics to Cybersecurity. Just customize and deploy. No
                starting from scratch.
              </p>
            </div>

            {/* Policy Library Card */}
            <div className="bg-white border rounded-xl shadow-sm p-5 max-w-md">
              <h4 className="font-semibold mb-1">Policy Library</h4>
              <p className="text-sm text-gray-500 mb-4">
                24 templates ready to use
              </p>

              <div className="space-y-2 text-sm">
                <PolicyRow label="Anti-Money Laundering" />
                <PolicyRow label="Privacy & Data Security" />
                <PolicyRow label="Business Continuity Plan" />
                <PolicyRow label="Cybersecurity Policy" />
                <PolicyRow label="Books & Records Policy" />
                <PolicyRow label="Advertising & Marketing" />
              </div>

              <button className="w-full mt-4 bg-blue-50 text-blue-600 font-medium text-sm py-2 rounded-lg hover:bg-blue-100 transition">
                Browse All Templates
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN — DISCLOSURES */}
          <div className="space-y-10">
            {/* Icon */}
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 text-xl">
              ✅
            </div>

            <div>
              <h3 className="font-serif text-3xl md:text-4xl text-gray-900 mb-4">
                Manage disclosures in one place
              </h3>
              <p className="text-gray-700 text-lg max-w-lg">
                Employees submit outside activities, gifts, and contributions
                digitally. Automatic conflict checks and instant certification
                mean no paperwork, no spreadsheets.
              </p>
            </div>

            {/* Disclosure Card */}
            <div className="bg-white border rounded-xl shadow-sm p-5 max-w-md">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h4 className="font-semibold">Outside Business Activity</h4>
                  <p className="text-sm text-gray-500">
                    Riverside Capital Partners
                  </p>
                </div>
                <span className="text-sm bg-green-100 text-green-700 px-3 py-1 rounded-full font-medium">
                  ✓ Approved
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                <div>
                  <p className="text-gray-400">Submitted by</p>
                  <p>Sarah Martinez</p>
                </div>
                <div>
                  <p className="text-gray-400">Date</p>
                  <p>Jan 15, 2025</p>
                </div>
                <div>
                  <p className="text-gray-400">Type</p>
                  <p>Board Advisory</p>
                </div>
                <div>
                  <p className="text-gray-400">Reference</p>
                  <p>#OBA2025-00847</p>
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <FileRow label="board_agreement.pdf" />
                <FileRow label="conflict_disclosure.pdf" />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

/* ===== Small Reusable Bits ===== */

const PolicyRow = ({ label }) => (
  <div className="flex items-center gap-2 bg-gray-50 px-3 py-2 rounded-lg">
    <span className="text-gray-400">📄</span>
    <span>{label}</span>
  </div>
);

const FileRow = ({ label }) => (
  <div className="flex items-center gap-2 bg-gray-50 px-3 py-2 rounded-lg">
    <span className="text-gray-400">📎</span>
    <span>{label}</span>
  </div>
);

export default PoliciesAndDisclosures;
