"use client";
import React, { useState, useEffect, useRef } from 'react';

// TypeScript Interface define kar di taake "value" aur "label" par error na aaye
interface StatItemProps {
  value: number;
  label: string;
}

const StatItem: React.FC<StatItemProps> = ({ value, label }) => {
  const [count, setCount] = useState<number>(0);
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        setIsVisible(entry.isIntersecting);
      });
    });
    
    if (domRef.current) {
      observer.observe(domRef.current);
    }
    
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible) {
      let start: number = 0;
      const end: number = value;
      const duration: number = 2000; // 2 seconds
      const increment: number = end / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    } else {
      setCount(0); // Reset to 0 when scrolled away
    }
  }, [isVisible, value]);

  return (
    <div ref={domRef} className="text-center">
      <div className="text-4xl md:text-5xl font-bold text-[#1D2144] mb-2">
        {count}
      </div>
      <p className="text-gray-500 font-medium">{label}</p>
    </div>
  );
};

const StatsSection: React.FC = () => {
  const stats = [
    { value: 785, label: "Global Brands" },
    { value: 533, label: "Happy Clients" },
    { value: 865, label: "Winning Award" },
    { value: 346, label: "Happy Clients" },
  ];

  return (
    <section className="py-20 bg-[#F8FAFF] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-12">
        {stats.map((stat, index) => (
          <StatItem key={index} value={stat.value} label={stat.label} />
        ))}
      </div>
    </section>
  );
};

export default StatsSection;