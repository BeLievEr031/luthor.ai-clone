import React from "react";

const ComplianceFeatures = () => {
  return (
    <section className="w-full bg-white py-24">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start border rounded-2xl p-12">

          {/* LEFT COLUMN */}
          <div className="space-y-10">
            {/* Icon */}
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 text-xl font-bold">
              !
            </div>

            <div>
              <h3 className="font-serif text-3xl md:text-4xl text-gray-900 mb-4">
                Catch violations before they publish
              </h3>
              <p className="text-gray-700 text-lg max-w-lg">
                AI spots compliance issues in your marketing and suggests compliant
                alternatives. Every piece of content is pre-screened before your final review.
              </p>
            </div>

            {/* AI Review Card */}
            <div className="bg-white border rounded-xl shadow-sm p-5 max-w-md">
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-semibold text-purple-600">
                  ✨ AI Review
                </span>
                <span className="text-xs text-gray-400">
                  09/26/2025 2:19 PM
                </span>
              </div>

              <p className="text-sm text-gray-700 mb-4">
                This statement uses superlative language without supporting data.
                SEC regulations require that marketing materials avoid unsubstantiated claims.
              </p>

              <div className="border-l-4 border-green-500 bg-green-50 p-3 text-sm">
                <p className="font-semibold text-gray-700 mb-2">
                  Suggested replacement
                </p>
                <div className="h-3 bg-gray-200 rounded mb-2" />
                <div className="h-3 bg-gray-200 rounded w-3/4" />
                <div className="text-right mt-2 text-blue-600 text-xs font-medium cursor-pointer">
                  ✓ Apply
                </div>
              </div>

              <div className="text-xs text-gray-400 mt-3">
                0 comments
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="space-y-10">
            {/* Icon */}
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
              <div className="grid grid-cols-3 gap-1">
                {Array.from({ length: 9 }).map((_, i) => (
                  <div
                    key={i}
                    className="w-2 h-2 bg-green-400 rounded-full"
                  />
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-serif text-3xl md:text-4xl text-gray-900 mb-4">
                Stay compliant across all channels
              </h3>
              <p className="text-gray-700 text-lg max-w-lg">
                Automatically monitor emails, social media, and website content
                for compliance risks. Everything is stored in SEC Rule 17a-4
                compliant archives, so you’re always audit-ready.
              </p>
            </div>

            {/* Communications Monitoring Card */}
            <div className="bg-white border rounded-xl shadow-sm p-5 max-w-md">
              <h4 className="font-semibold mb-1">
                Communications Monitoring
              </h4>
              <p className="text-sm text-gray-500 mb-4">
                3 channels active
              </p>

              <div className="space-y-2 text-sm">
                <Row label="Email" value="842 scanned" />
                <Row label="Social Media" value="123 posts" />
                <Row label="Website" value="7 pages" />
              </div>

              <div className="mt-4 bg-green-50 text-green-700 text-sm font-medium px-3 py-2 rounded-lg text-center">
                ✓ 0 flags this month
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

/* ===== Small Reusable Row ===== */

const Row = ({ label, value }) => (
  <div className="flex justify-between items-center bg-gray-50 px-3 py-2 rounded-lg">
    <span>{label}</span>
    <span className="text-gray-600">{value}</span>
  </div>
);

export default ComplianceFeatures;
