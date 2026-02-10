import React from "react";

const ComplianceDashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* SIDEBAR */}
      <aside className="w-64 bg-white border-r px-5 py-6 hidden md:block">
        <div className="font-semibold text-lg mb-8">✳ Reviewgate</div>

        <nav className="space-y-6 text-sm">
          <div>
            <p className="text-gray-400 uppercase text-xs mb-2">Main</p>
            <ul className="space-y-2">
              <li className="font-medium">🏠 Home</li>
              <li className="text-gray-600">📅 Calendar</li>
            </ul>
          </div>

          <div>
            <p className="text-gray-400 uppercase text-xs mb-2">
              Content Review
            </p>
            <ul className="space-y-2 text-gray-600">
              <li>Marketing Review</li>
              <li>Email Review</li>
              <li>Social Media Review</li>
              <li>Website Monitoring</li>
            </ul>
          </div>

          <div>
            <p className="text-gray-400 uppercase text-xs mb-2">Compliance</p>
            <ul className="space-y-2 text-gray-600">
              <li>Policies</li>
              <li>Training</li>
              <li>Disclosures</li>
              <li>Archives</li>
              <li>Vendors</li>
            </ul>
          </div>

          <div className="pt-6 border-t text-gray-600 space-y-2">
            <div>Reports</div>
            <div>Settings</div>
          </div>
        </nav>
      </aside>

      {/* MAIN */}
      <main className="flex-1 p-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT + CENTER */}
        <div className="lg:col-span-2 space-y-6">
          {/* STATUS */}
          <div className="bg-white rounded-xl border p-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold">
                ✓
              </div>
              <div>
                <h3 className="font-semibold">Compliance System Active</h3>
                <p className="text-sm text-gray-500">
                  Protecting Riverside Wealth Advisors 24/7 · Good afternoon,
                  Sarah
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  Last scan: 2 minutes ago · Next check: in 4 hours
                </p>
              </div>
            </div>

            <button className="border px-4 py-2 rounded-lg text-sm">
              + Add Employee
            </button>
          </div>

          {/* ACTION REQUIRED */}
          <div className="bg-white rounded-xl border p-6">
            <h4 className="font-semibold mb-3">Action Required</h4>

            <div className="flex items-center justify-between bg-yellow-50 p-4 rounded-lg">
              <div>
                <p className="font-medium">
                  3 marketing documents ready for review
                </p>
                <p className="text-sm text-gray-500">
                  Pre-screened for compliance issues
                </p>
              </div>
              <button className="border px-4 py-2 rounded-lg text-sm">
                Review
              </button>
            </div>
          </div>

          {/* ACTIVE MONITORING */}
          <div className="bg-white rounded-xl border p-6">
            <h4 className="font-semibold mb-4">Active Monitoring</h4>

            <div className="space-y-4 text-sm">
              <Item
                title="Scanned 8 marketing emails"
                status="✓ 0 issues found"
                time="12 minutes ago"
              />
              <Item
                title="Reviewed employee disclosures"
                status="✓ All within limits"
                time="1 hour ago"
              />
              <Item
                title="Generated policy draft updates"
                status="✓ 2 policy drafts ready"
                time="2 hours ago"
              />
              <Item
                title="Jessica Park submitted Webinar Slides"
                time="6 hours ago"
              />
              <Item
                title="David Moran submitted Monthly Portfolio Update"
                time="1 day ago"
              />
            </div>
          </div>
        </div>

        {/* RIGHT SIDEBAR */}
        <div className="space-y-6">
          {/* COMPLIANCE HEALTH */}
          <div className="bg-white rounded-xl border p-6 text-center">
            <h4 className="font-semibold mb-4">Compliance Health</h4>
            <div className="w-40 h-40 mx-auto rounded-full border-[10px] border-green-500 flex items-center justify-center">
              <div>
                <div className="text-3xl font-bold text-green-600">92%</div>
                <div className="text-sm text-gray-500">Excellent</div>
              </div>
            </div>
          </div>

          {/* RISK THRESHOLDS */}
          <div className="bg-white rounded-xl border p-6">
            <h4 className="font-semibold mb-4">Risk Thresholds</h4>
            <div className="grid grid-cols-3 text-center text-sm">
              <div>
                <div className="text-xl font-bold">19</div>
                <div className="text-gray-500">Below</div>
              </div>
              <div>
                <div className="text-xl font-bold text-yellow-600">2</div>
                <div className="text-gray-500">Approaching</div>
              </div>
              <div>
                <div className="text-xl font-bold text-red-600">0</div>
                <div className="text-gray-500">Exceeded</div>
              </div>
            </div>
          </div>

          {/* WHAT'S NEW */}
          <div className="bg-white rounded-xl border p-6">
            <h4 className="font-semibold mb-3">What’s New</h4>
            <p className="font-medium text-sm mb-1">
              Added Regulation S-P policy template
              <span className="ml-2 text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded">
                New
              </span>
            </p>
            <p className="text-sm text-gray-500">
              Ready-to-customize policy template covering incident response and
              encryption.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

/* ===== Small Components ===== */

const Item = ({ title, status, time }) => (
  <div className="flex justify-between items-start">
    <div>
      <p className="font-medium">{title}</p>
      {status && <p className="text-green-600 text-xs mt-1">{status}</p>}
    </div>
    <p className="text-xs text-gray-400">{time}</p>
  </div>
);

export default ComplianceDashboard;
