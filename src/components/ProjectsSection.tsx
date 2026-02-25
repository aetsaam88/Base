"use client";

import React, { useState } from 'react';

const ProjectsSection = () => {
const [filter, setFilter] = useState('Branding Strategy');
  const categories = ['All', 'Branding Strategy', 'Digital Experiences', 'Ecommerce'];

  // Data array with 4 items for each category (Total 12 + All)
  const projects = [
    // Branding Strategy (4 items)
{ id: 1, title: "Modern Brand", category: 'Branding Strategy', size: 'large', img: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85' },
    { id: 2, title: "Vision Identity", category: 'Branding Strategy', img: 'https://images.unsplash.com/photo-1558655146-d09347e92766' },
    { id: 3, title: "Core Branding", category: 'Branding Strategy', img: 'https://images.unsplash.com/photo-1626785774573-4b799315345d' },
    { id: 4, title: "Global Logo", category: 'Branding Strategy', img: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302' },

    // Digital Experiences (4 items)
    { id: 5, title: "VR Interface", category: 'Digital Experiences', img: 'https://images.unsplash.com/photo-1478416272538-5f7e51dc5400' },
    { id: 6, title: "Mobile App X", category: 'Digital Experiences', img: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c' },
    { id: 7, title: "Dashboard UI", category: 'Digital Experiences', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71' },
    { id: 8, title: "Web Platform", category: 'Digital Experiences', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f' },

    // Ecommerce (4 items)
    { id: 9, title: "Shopify Store", category: 'Ecommerce', img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d' },
    { id: 10, title: "Product Catalog", category: 'Ecommerce', img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30' },
    { id: 11, title: "Checkout Flow", category: 'Ecommerce', img: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3' },
    { id: 12, title: "Payment Gateway", category: 'Ecommerce', img: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3' },
  ];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-[#1D2144] mb-4">Our Latest Projects</h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            A showcase of our diverse work across branding, digital, and ecommerce.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          <div className="bg-gray-50 p-1.5 rounded-full flex flex-wrap justify-center gap-2 border border-gray-200">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-8 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                  filter === cat 
                  ? 'bg-blue-600 text-white shadow-lg' 
                  : 'text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 4-Column Grid (Desktop) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProjects.map((project) => (
            <div 
              key={project.id}
              className="group relative overflow-hidden rounded-2xl bg-gray-100 aspect-[3/4] shadow-sm hover:shadow-xl transition-all duration-500"
            >
              <img 
                src={`${project.img}?auto=format&fit=crop&q=80&w=600`} 
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              
              {/* Overlay with details */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6 text-white">
                <span className="text-xs font-medium text-blue-400 uppercase tracking-widest mb-2">
                  {project.category}
                </span>
                <h4 className="text-xl font-bold">{project.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;