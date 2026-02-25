const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-white min-h-[80vh] flex items-center">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <div className="z-10">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-[1.1]">
            Next.js SaaS Boilerplate <br /> Template with Landing Page
          </h1>
          <p className="mt-6 text-gray-500 text-lg max-w-lg">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque fringilla magna mauris. 
            Nulla fermentum viverra sem eu rhoncus consequat varius nisi pueri, posuere magna.
          </p>
          
          <div className="mt-10 flex flex-wrap items-center gap-8">
            <button className="bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-700 shadow-lg shadow-blue-200">
              Get Started Now
            </button>
            <div>
              <p className="text-gray-900 font-bold text-lg">Call us (0123) 456 - 789</p>
              <p className="text-gray-500 text-sm">For any question or concern</p>
            </div>
          </div>
        </div>

        {/* Right Side: Image with Blue Circle */}
        <div className="relative flex justify-center lg:justify-end">
          {/* Large Blue Circle Background */}
          <div className="relative w-[350px] h-[350px] md:w-[500px] md:h-[500px] lg:w-[600px] lg:h-[600px] bg-blue-600 rounded-full overflow-hidden flex items-end">
            {/* Main Image (Replace src with your image) */}
            <img 
              src="/hero.webp" 
              alt="Person working" 
              className="w-full h-auto object-cover"
            />
            
          
          </div>
        </div>
      </div>

      {/* Decorative background shape (optional) */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-50 rounded-full -z-10"></div>
    </section>
  );
};

export default Hero;