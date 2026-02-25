const Features = () => {
  const features = [
    {
      title: "Cutting-edge Features",
      desc: "Lorem ipsum dolor sit amet conse adipiscing elit.",
      icon: (
        <div className="w-16 h-16 bg-[#F85D81] rounded-full flex items-center justify-center text-white">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
        </div>
      ),
    },
    {
      title: "10+ Useful Integrations",
      desc: "Lorem ipsum dolor sit amet conse adipiscing elit.",
      icon: (
        <div className="w-16 h-16 bg-[#1AD574] rounded-full flex items-center justify-center text-white">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>
        </div>
      ),
    },
    {
      title: "High-quality Modern Design",
      desc: "Lorem ipsum dolor sit amet conse adipiscing elit.",
      icon: (
        <div className="w-16 h-16 bg-[#FF9466] rounded-full flex items-center justify-center text-white">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
        </div>
      ),
    },
  ];

  return (
    <section id="Features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {features.map((item, index) => (
            <div key={index} className="flex items-start gap-6">
              {item.icon}
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;