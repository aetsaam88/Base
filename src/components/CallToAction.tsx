import React from 'react';

const CallToAction: React.FC = () => {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto bg-[#4E6BFF] rounded-[40px] p-10 md:p-20 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
        
        {/* Background Decorative Waves (SVG) */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path 
              d="M0 80 Q25 70 50 80 T100 80" 
              fill="none" 
              stroke="white" 
              strokeWidth="0.5" 
            />
            <path 
              d="M0 90 Q25 80 50 90 T100 90" 
              fill="none" 
              stroke="white" 
              strokeWidth="0.5" 
            />
          </svg>
        </div>

        {/* Text Content */}
        <div className="relative z-10 max-w-2xl text-center md:text-left">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Join with 5000+ Startups Growing with Base.
          </h2>
          <p className="text-blue-100 text-lg md:text-xl leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc quis nibh lorem. 
            Duis sed odio lorem. In a efficitur leo. Ut venenatis rhoncus.
          </p>
        </div>

        {/* Button */}
        <div className="relative z-10">
          <button className="bg-white text-[#4E6BFF] px-10 py-5 rounded-full font-bold text-lg hover:bg-opacity-90 transition-all shadow-xl active:scale-95 whitespace-nowrap">
            Get Started Now
          </button>
        </div>
        
      </div>
    </section>
  );
};

export default CallToAction;