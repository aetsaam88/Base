"use client";
import React from 'react';

const TrustedBrands: React.FC = () => {
  // Brand logos data
  const brands = [
    { name: "Logitech", url: "https://upload.wikimedia.org/wikipedia/commons/1/17/Logitech_logo.svg" },
    { name: "Dropcam", url: "https://upload.wikimedia.org/wikipedia/commons/b/b8/Dropcam_logo.svg" },
    { name: "AMD", url: "https://upload.wikimedia.org/wikipedia/commons/7/7c/AMD_Logo.svg" },
    { name: "Nike", url: "https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg" },
    { name: "Mandiri", url: "https://upload.wikimedia.org/wikipedia/commons/a/ad/Bank_Mandiri_logo_2016.svg" },
    { name: "Amazon", url: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
        {/* Header */}
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-[#1D2144] mb-4">
            Trusted by Global Brands
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.
          </p>
        </div>

        {/* Logos Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-12 items-center justify-items-center opacity-60 hover:opacity-100 transition-opacity duration-500">
          {brands.map((brand, index) => (
            <div key={index} className="w-32 h-12 flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 transform hover:scale-110">
              <img 
                src={brand.url} 
                alt={brand.name} 
                className="max-w-full max-h-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedBrands;