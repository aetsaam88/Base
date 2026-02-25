"use client";
import React from 'react';
import { useRouter } from 'next/navigation';
import { ChevronLeft, Facebook, Twitter, Linkedin } from 'lucide-react';

import Navbar from "../../../components/Navbar"; 
import Footer from "../../../components/Footer";

const BlogDetailPage = ({ params }: { params: { id: string } }) => {
  const router = useRouter();

  // Dummy Data (Asal mein aap ise API ya constants se le sakte hain)
  const blogData = {
    title: "Lorem ipsum dolor sit amet, consectetur adipiscing seddo eiusmod",
    author: "Juhan Ahamed",
    date: "Aug 28 2024",
    category: "Events",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f",
    content: `
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
      Quis enim lobortis scelerisque fermentum. Neque sodales utetiam sit amet. Ligula ullamcorper malesuada proin libero 
      nuncconsequat interdum varius. Quam pellentesque nec nam aliquamsem et tortor consequat. Pellentesque adipiscing 
      commodo elitat imperdiet.
    `
  };

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Navigation */}
      <div className="max-w-4xl mx-auto px-6 pt-10">
        <button 
          onClick={() => router.back()}
          className="flex items-center text-gray-500 hover:text-blue-600 transition-colors mb-8"
        >
          <ChevronLeft size={20} /> Back to Blogs
        </button>

        {/* Main Image */}
        <div className="w-full h-[400px] rounded-3xl overflow-hidden mb-10">
          <img 
            src={blogData.image} 
            alt="Blog Detail" 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Title */}
        <h1 className="text-3xl md:text-5xl font-bold text-[#1D2144] mb-8 leading-tight">
          {blogData.title}
        </h1>

        {/* Meta Info */}
        <div className="flex flex-wrap gap-8 mb-10 border-b pb-8 border-gray-100">
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Author:</p>
            <p className="font-semibold text-gray-700">{blogData.author}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Published On:</p>
            <p className="font-semibold text-gray-700">{blogData.date}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Category:</p>
            <p className="font-semibold text-gray-700">{blogData.category}</p>
          </div>
        </div>

        {/* Content */}
        <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed mb-12">
          <p>{blogData.content}</p>
          <p className="mt-4">{blogData.content}</p>
        </div>

        {/* Share Section */}
        <div className="flex items-center gap-4 pt-8 border-t border-gray-100">
          <span className="text-sm font-bold text-gray-900">Share On:</span>
          <div className="flex gap-3">
            <button className="p-2 bg-[#3b5998] text-white rounded-full hover:opacity-80"><Facebook size={16}/></button>
            <button className="p-2 bg-black text-white rounded-full hover:opacity-80"><Twitter size={16}/></button>
            <button className="p-2 bg-[#0077b5] text-white rounded-full hover:opacity-80"><Linkedin size={16}/></button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Yeh line sab se zaroori hai error khatam karne ke liye
export default BlogDetailPage;