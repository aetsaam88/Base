"use client";

import React from 'react';
// Icons ke liye Lucide use kar rahe hain, aap simple SVG bhi laga sakte hain
import { Facebook, Twitter, Instagram } from 'lucide-react';

const TeamSection = () => {
  const team = [
    {
      id: 1,
      name: "Matheus Ferrero",
      role: "Product Manager",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&h=500&fit=crop",
    },
    {
      id: 2,
      name: "Eva Hudson",
      role: "Product Designer",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&h=500&fit=crop",
    },
    {
      id: 3,
      name: "Jackie Sanders",
      role: "Web Designer",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=500&fit=crop",
    },
  ];

  return (
    <section className="py-24 px-4 bg-white relative overflow-hidden">
      {/* Background Decorative Shapes (Image mein jo triangles hain) */}
      <div className="absolute top-20 right-10 w-8 h-8 bg-pink-400 rotate-45 opacity-60 hidden md:block" style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}></div>
      <div className="absolute bottom-40 left-10 w-6 h-6 bg-orange-400 rotate-12 opacity-60 hidden md:block" style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}></div>

      <div className="max-w-6xl mx-auto text-center">
        {/* Header */}
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-[#1D2144] mb-4">
            Meet With Our Creative Dedicated Team
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. In convallis tortor eros. Donec vitae tortor lacus. Phasellus aliquam ante in maximus.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {team.map((member) => (
            <div key={member.id} className="group">
              {/* Image Container with Hover Effect */}
              <div className="relative overflow-hidden rounded-2xl aspect-square mb-6 shadow-lg">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Social Icons Overlay - Hover par show hoga */}
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a href="#" className="p-3 bg-white rounded-full text-blue-600 hover:bg-blue-600 hover:text-white transition-all transform hover:-translate-y-1">
                    <Facebook size={20} />
                  </a>
                  <a href="#" className="p-3 bg-white rounded-full text-blue-400 hover:bg-blue-400 hover:text-white transition-all transform hover:-translate-y-1">
                    <Twitter size={20} />
                  </a>
                  <a href="#" className="p-3 bg-white rounded-full text-pink-600 hover:bg-pink-600 hover:text-white transition-all transform hover:-translate-y-1">
                    <Instagram size={20} />
                  </a>
                </div>
              </div>

              {/* Member Details */}
              <h4 className="text-xl font-bold text-[#1D2144] mb-1">{member.name}</h4>
              <p className="text-gray-400 text-sm font-medium">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;