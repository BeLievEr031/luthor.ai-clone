import React from "react";

const TestimonialCallout = () => {
  return (
    <section className="w-full bg-white py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-[#A8FF8A] rounded-2xl px-10 md:px-16 py-16">
          <blockquote className="font-serif text-3xl md:text-4xl lg:text-5xl text-gray-900 leading-snug max-w-5xl">
            &ldquo;Reviewgate turned compliance from stress to seamless — it
            helps us move fast without second-guessing risk.&rdquo;
          </blockquote>

          <div className="mt-10">
            <p className="text-sm font-semibold tracking-wide text-gray-900 uppercase">
              Victor
            </p>
            <p className="text-sm text-gray-800 mt-1">CCO PCM Encore</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialCallout;
