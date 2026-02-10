import React from "react";

const ComplianceStats = () => {
  return (
    <section className="w-full bg-[#F4F8F2] py-20">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 text-center md:text-left">

          {/* Stat 1 */}
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <div className="font-serif text-5xl md:text-6xl text-gray-900">
              7x
            </div>
            <p className="text-gray-700 max-w-xs">
              Amount of assets<br className="hidden md:block" />
              reviewed per week
            </p>
          </div>

          {/* Stat 2 */}
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <div className="font-serif text-5xl md:text-6xl text-gray-900">
              $29,500+
            </div>
            <p className="text-gray-700 max-w-xs">
              Avg annual compliance<br className="hidden md:block" />
              savings per year
            </p>
          </div>

          {/* Stat 3 */}
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <div className="font-serif text-5xl md:text-6xl text-gray-900">
              15+
            </div>
            <p className="text-gray-700 max-w-xs">
              Avg hours a<br className="hidden md:block" />
              week reclaimed
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ComplianceStats;
