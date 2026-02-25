"use client";
import React, { useState } from 'react';
import Link from 'next/link';

const PricingSection = () => {
  const [isAnnual, setIsAnnual] = useState(false);

  // Pricing data
  const pricingData = {
    monthly: [
      { name: "Starter", price: "29", period: "per month" },
      { name: "Growth Plan", price: "59", period: "per month" },
      { name: "Business", price: "139", period: "per month" },
    ],
    annual: [
      { name: "Starter", price: "348", period: "per year" },
      { name: "Growth Plan", price: "708", period: "per year" },
      { name: "Business", price: "1668", period: "per year" },
    ],
  };

  const currentPlans = isAnnual ? pricingData.annual : pricingData.monthly;

  return (
    <section id="pricing" className="py-20 px-4 bg-[#F8FAFF] font-sans">
      <div className="max-w-7xl mx-auto text-center">
        {/* Title Section */}
        <h2 className="text-3xl md:text-5xl font-bold text-[#1D2144] mb-6">
          Great Affordable Pricing Plans
        </h2>
        <p className="max-w-2xl mx-auto text-gray-500 mb-10">
          It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.
        </p>

        {/* Toggle Switch */}
        <div className="flex items-center justify-center gap-4 mb-16">
          <span className={`font-medium transition-colors ${!isAnnual ? 'text-gray-900' : 'text-gray-400'}`}>Bill Monthly</span>
          <button 
            onClick={() => setIsAnnual(!isAnnual)}
            className="w-14 h-7 bg-blue-600 rounded-full relative transition-colors duration-300 focus:outline-none"
          >
            <div className={`absolute top-1 left-1 bg-white w-5 h-5 rounded-full transition-transform duration-300 ${isAnnual ? 'translate-x-7' : 'translate-x-0'}`} />
          </button>
          <span className={`font-medium transition-colors ${isAnnual ? 'text-gray-900' : 'text-gray-400'}`}>Bill Annually</span>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {currentPlans.map((plan, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 flex flex-col items-center hover:shadow-md transition-shadow">
              <h3 className="text-xl font-bold text-gray-800 mb-6">{plan.name}</h3>
              
              <div className="flex items-baseline mb-2">
                <span className="text-4xl font-bold text-gray-900">${plan.price}</span>
                <span className="text-gray-500 ml-1">/{plan.period}</span>
              </div>
              <p className="text-gray-400 text-sm mb-8">No credit card required</p>

              {/* Dynamic Link: Passing plan details to checkout page */}
              <Link 
                href={{
                  pathname: '/checkout',
                  query: { 
                    plan: plan.name, 
                    price: plan.price, 
                    period: plan.period 
                  },
                }} 
                className="w-full"
              >
                <button className={`w-full py-3 px-6 rounded-full font-semibold mb-10 transition-all active:scale-95 ${
                  plan.name === "Growth Plan" ? "bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-200" : "bg-pink-100 text-pink-600 hover:bg-pink-200"
                }`}>
                  Try for free
                </button>
              </Link>

              {/* Features List */}
              <div className="space-y-4 text-gray-600 w-full text-sm">
                <p className="border-t pt-4">400 GB Storage</p>
                <p className="border-t pt-4">Unlimited Photos & Videos</p>
                <p className="border-t pt-4">Exclusive Support</p>
                <p className="border-t py-4 border-b">7-day free trial</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;