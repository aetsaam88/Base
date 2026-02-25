"use client";
import React from 'react';
import Link from 'next/link'; // <--- Link import karein

interface BlogPost {
  id: number;
  author: string;
  date: string;
  title: string;
  image: string;
}

const BlogSection: React.FC = () => {
  const blogs: BlogPost[] = [
    {
      id: 1,
      author: "Juhan Ahamed",
      date: "Aug 28 2024",
      title: "Lorem ipsum dolor sit amet, consectetur adipiscing",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop"
    },
    {
      id: 2,
      author: "Juhan Ahamed",
      date: "Aug 28 2024",
      title: "Lorem ipsum dolor sit amet, consectetur adipiscing...",
      image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&h=400&fit=crop"
    },
    {
      id: 3,
      author: "Juhan Ahamed",
      date: "Aug 28 2024",
      title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=400&fit=crop"
    }
  ];

  return (
    <section id="BlogSection" className="py-24 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-[#1D2144] mb-4">Latest Blogs & News</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Check out our latest insights and industry updates.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <div key={blog.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
              
              {/* Image Container with Overlay Button */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src={blog.image} 
                  alt={blog.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Dark Overlay & Center Button */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  {/* Link wrapper use karein */}
                  <Link href={`/blog/${blog.id}`}>
                    <button className="bg-white text-[#1D2144] px-6 py-2 rounded-full font-bold transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 hover:bg-blue-600 hover:text-white">
                      Read More
                    </button>
                  </Link>
                </div>
              </div>

              {/* Text Content */}
              <div className="p-6">
                <div className="flex items-center gap-4 text-xs text-gray-400 mb-3">
                  <span>👤 {blog.author}</span>
                  <span>📅 {blog.date}</span>
                </div>
                <Link href={`/blog/${blog.id}`}>
                  <h3 className="text-lg font-bold text-[#1D2144] group-hover:text-blue-600 transition-colors cursor-pointer">
                    {blog.title}
                  </h3>
                </Link>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;