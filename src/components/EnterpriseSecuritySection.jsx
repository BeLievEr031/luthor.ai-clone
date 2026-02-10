import React from "react";

const EnterpriseSecurity = () => {
  return (
    <section className="w-full bg-white py-28">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <h2 className="font-serif text-4xl md:text-5xl text-gray-900 mb-6 leading-tight">
            Enterprise-ready security built
            <br />
            for compliance data
          </h2>
          <p className="text-lg text-gray-700">
            Your firm’s regulatory documents, filings, and archives are
            protected with the same rigor you apply to your clients’ assets.
          </p>
        </div>

        {/* 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {/* Built-in Security */}
          <div>
            <h3 className="font-serif text-2xl text-gray-900 mb-4">
              Built-in Security
            </h3>
            <p className="text-gray-700 mb-6">
              We're committed to securing your data.
            </p>
            <ul className="space-y-3 text-gray-800 list-disc list-inside">
              <li>SOC 2 Type II and SEC 17a-4 certified</li>
              <li>Immutable WORM-based storage and multi-factor access</li>
              <li>Real-time monitoring and audit-ready logs</li>
            </ul>
          </div>

          {/* Privacy & Control */}
          <div>
            <h3 className="font-serif text-2xl text-gray-900 mb-4">
              Privacy & Control
            </h3>
            <p className="text-gray-700 mb-6">
              You control access to your data.
            </p>
            <ul className="space-y-3 text-gray-800 list-disc list-inside">
              <li>You control permissions and retention policies</li>
              <li>Reviewgate never takes ownership of your data</li>
              <li>Access is limited to providing requested services</li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-serif text-2xl text-gray-900 mb-4">
              24/7 Customer Support
            </h3>
            <p className="text-gray-700 mb-6">
              Compliance doesn’t sleep. Neither do we.
            </p>
            <ul className="space-y-3 text-gray-800 list-disc list-inside">
              <li>Round-the-clock access to our support team</li>
              <li>Fast resolutions for critical requests</li>
              <li>Real experts, not chatbots</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EnterpriseSecurity;
