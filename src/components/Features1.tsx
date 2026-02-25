import React from 'react';

const FeaturesSection = () => {
  const features = [
    {
      title: "Crafted for Startups",
      icon: (
        <svg className="w-10 h-10 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
          <path d="M5 19h4v-7H5v7zm6 0h4V5h-4v14zm6-11v11h4V8h-4z" />
        </svg>
      ),
    },
    {
      title: "Pre-built Pages",
      icon: (
        <svg className="w-10 h-10 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2L1 7l11 5 11-5-11-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
        </svg>
      ),
    },
    {
      title: "All Essential Sections",
      icon: (
        <svg className="w-10 h-10 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 14H7v-2h5v2zm5-4H7v-2h10v2zm0-4H7V7h10v2z" />
        </svg>
      ),
    },
    {
      title: "Speed Optimized",
      icon: (
        <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 3" />
        </svg>
      ),
    },
    {
      title: "Fully Customizable",
      icon: (
        <svg className="w-10 h-10 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
          <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" />
        </svg>
      ),
    },
    {
      title: "Regular Updates",
      icon: (
        <svg className="w-10 h-10 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 14H7v-2h5v2zm5-4H7v-2h10v2zm0-4H7V7h10v2z" />
        </svg>
      ),
    },
  ];

  const description = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. In convallis tortor.";

  return (
    <section className="py-10 px-10 md:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold text-[#1D2144] mb-4">
            An Amazing Next.js Boilerplate
          </h2>
          <p className="text-gray-500 text-base md:text-lg">
            With All Essential Integrations - DB, Auth, Payment, Sanity, MDX, and more
          </p>
        </div>

        {/* 6-Grid Feature Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
          {features.map((feature, index) => (
            <div key={index} className="group">
              <div className="mb-6 inline-block p-3 bg-blue-50 rounded-lg group-hover:bg-blue-100 transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-[#1D2144] mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-500 leading-relaxed text-sm md:text-base">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;