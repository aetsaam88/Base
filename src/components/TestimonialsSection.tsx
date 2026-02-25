"use client";

import React, { useState } from 'react';

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Devid Smith",
      role: "Founder @democompany",
      content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. In dolor diam, feugiat quis enim sed, ullamcorper semper ligula. Mauris consequat justo volutpat.",
      image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=400&h=400&fit=crop",
      company: "dropcam"
    },
    {
      id: 2,
      name: "Jhon Doe",
      role: "CEO @techstack",
      content: "Proin sed libero enim. Sed portittor lectus nibh. Vivamus magna justo, lacinia eget consectetur sed, convallis at tellus. Curabitur aliquet quam id dui posuere.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
      company: "techstack"
    },
    {
      id: 3,
      name: "Sarah Jenkins",
      role: "Designer @creativehub",
      content: "Nulla quis lorem ut libero malesuada feugiat. Donec rutrum congue leo eget malesuada. Curabitur arcu erat, accumsan id imperdiet et, porttitor at sem.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
      company: "creativehub"
    },
    {
      id: 4,
      name: "Michael Chen",
      role: "CTO @innovate",
      content: "Pellentesque in ipsum id orci porta dapibus. Sed porttitor lectus nibh. Mauris blandit aliquet elit, eget tincidunt nibh pulvinar a. Donec sollicitudin molestie.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
      company: "innovate"
    }
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  return (
    <section className="py-20 px-4 bg-[#F8FAFF]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-[#1D2144] mb-4">Client’s Testimonials</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.
          </p>
        </div>

        {/* Testimonial Card Container */}
        <div className="relative max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 p-8 md:p-12 transition-all duration-500">
            <div className="flex flex-col md:flex-row items-center gap-12">
              
              {/* Image Section */}
              <div className="w-full md:w-1/3">
                <div className="aspect-square rounded-xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-500 shadow-lg">
                  <img 
                    src={testimonials[currentIndex].image} 
                    alt={testimonials[currentIndex].name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Content Section */}
              <div className="w-full md:w-2/3 relative">
                {/* Quote Icon Background */}
                <span className="text-blue-100 text-8xl absolute -top-10 -left-4 font-serif opacity-50">“</span>
                
                <p className="text-xl md:text-2xl italic text-gray-600 mb-8 relative z-10 leading-relaxed">
                  {testimonials[currentIndex].content}
                </p>

                <div className="flex justify-between items-end">
                  <div>
                    <h4 className="text-xl font-bold text-[#1D2144]">{testimonials[currentIndex].name}</h4>
                    <p className="text-gray-400">{testimonials[currentIndex].role}</p>
                  </div>
                  <div className="flex items-center gap-2 opacity-40 grayscale font-bold text-2xl tracking-tighter italic">
                     {/* Placeholder for Company Logo/Text */}
                     {testimonials[currentIndex].company}
                  </div>
                </div>
                
                {/* Decorative Side Border (Image mein jo red/blue line thi) */}
                <div className="absolute right-[-32px] md:right-[-48px] top-0 bottom-0 w-1.5 flex flex-col">
                  <div className="h-1/2 bg-blue-500"></div>
                  <div className="h-1/2 bg-pink-400"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <div className="flex justify-center gap-4 mt-12">
            <button 
              onClick={prevSlide}
              className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-blue-600 hover:bg-blue-600 hover:text-white transition-all shadow-sm active:scale-95"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
            </button>
            <button 
              onClick={nextSlide}
              className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-blue-600 hover:bg-blue-600 hover:text-white transition-all shadow-sm active:scale-95"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;