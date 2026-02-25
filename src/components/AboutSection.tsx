"use client";
import { useState } from 'react';

const AboutSection = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  // YouTube video ID (apni marzi ki video ID yahan dalen)
  const videoId = "your-youtube-video-id"; 

  return (
    <section id="AboutSection" className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Side: Images Grid (from your photo) */}
        <div className="relative grid grid-cols-2 gap-4">
          <div className="space-y-4">
            <img src="/about-01.webp" alt="Work 1" className="rounded-2xl shadow-lg w-full h-64 object-cover" />
            <img src="/about-02.webp" alt="Work 2" className="rounded-2xl shadow-lg w-full h-64 object-cover" />
          </div>
          <div className="pt-12">
            <img src="/about-03.webp" alt="Work 3" className="rounded-2xl shadow-lg w-full h-[500px] object-cover" />
          </div>
          {/* Decorative Blue Half-Circle */}
          <div className="absolute -bottom-10 left-1/4 w-40 h-20 bg-blue-600 rounded-t-full -z-10 opacity-80"></div>
        </div>

        {/* Right Side: Content */}
        <div>
          <span className="text-blue-600 font-semibold tracking-wide uppercase text-sm">Why Choose Us</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4 leading-tight">
            Next.js Template with Powerful Integrations
          </h2>
          <p className="mt-6 text-gray-500 text-lg leading-relaxed">
            It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum.
          </p>

          {/* Play Button Section */}
          <div className="mt-10 flex items-center gap-6">
            <button 
              onClick={() => setIsVideoOpen(true)}
              className="relative group flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full hover:scale-110 transition-transform duration-300"
            >
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-xl shadow-blue-200">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              {/* Pulse Animation Effect */}
              <div className="absolute inset-0 bg-blue-400 rounded-full animate-ping opacity-25 group-hover:opacity-0"></div>
            </button>
            
            <span className="font-bold text-gray-900 uppercase tracking-widest text-sm">
              See How We Work
            </span>
          </div>
        </div>
      </div>

      {/* Video Modal Overlay */}
      {isVideoOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 p-4">
          <button 
            onClick={() => setIsVideoOpen(false)}
            className="absolute top-10 right-10 text-white hover:text-gray-300"
          >
            <svg width="40" height="40" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
          
          <div className="w-full max-w-4xl aspect-video rounded-2xl overflow-hidden shadow-2xl">
            <iframe 
              width="100%" 
              height="100%" 
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
              title="YouTube video player" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </section>
  );
};

export default AboutSection;