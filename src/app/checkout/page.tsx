"use client";
import React, { Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';
import Navbar from "../../components/Navbar"; 
import Footer from "../../components/Footer";

// Main Content Component
const CheckoutContent = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  // URL se data nikalna (Default values rakhi hain agar URL khali ho)
  const planName = searchParams.get('plan') || "Growth Plan";
  const price = searchParams.get('price') || "59.00";
  const period = searchParams.get('period') || "per month";

  return (
    <div className="min-h-screen bg-white flex flex-col md:flex-row">
      {/* Left Side: Dynamic Order Summary */}
      <div className="w-full md:w-1/2 bg-gray-50 p-8 md:p-20 flex flex-col justify-center">
        <button 
          onClick={() => router.back()}
          className="flex items-center text-gray-500 hover:text-black mb-12 transition-colors"
        >
          <ChevronLeft size={20} /> Back
        </button>
        
        <div className="max-w-md">
          <p className="text-gray-500 font-medium mb-2">Subscribe to Base {planName}</p>
          <div className="flex items-baseline gap-2 mb-8 border-b pb-8">
            <span className="text-6xl font-bold text-gray-900">${price}</span>
            <span className="text-gray-500 text-xl font-medium">{period}</span>
          </div>
          
          <div className="space-y-4">
            <div className="flex justify-between text-gray-600">
              <span>{planName}</span>
              <span>${price}</span>
            </div>
            <div className="pt-4 flex justify-between font-bold text-lg text-[#1D2144]">
              <span>Total due today</span>
              <span>${price}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side: Payment Form (Stripe Style) */}
      <div className="w-full md:w-1/2 p-8 md:p-20 flex flex-col justify-center">
        <div className="max-w-md w-full mx-auto">
          <h2 className="text-2xl font-bold mb-8 text-[#1D2144]">Contact information</h2>
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input type="email" placeholder="email@example.com" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all" required />
            </div>

            <h2 className="text-2xl font-bold mt-10 mb-4 text-[#1D2144]">Payment method</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Card information</label>
                <div className="relative">
                  <input type="text" placeholder="1234 1234 1234 1234" className="w-full p-3 border border-gray-200 rounded-t-lg outline-none focus:border-blue-500" />
                  <div className="absolute right-3 top-3 flex gap-1">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4" />
                    <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-4" />
                  </div>
                </div>
                <div className="flex">
                  <input type="text" placeholder="MM / YY" className="w-1/2 p-3 border-l border-b border-r border-gray-200 rounded-bl-lg outline-none focus:border-blue-500" />
                  <input type="text" placeholder="CVC" className="w-1/2 p-3 border-b border-r border-gray-200 rounded-br-lg outline-none focus:border-blue-500" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Cardholder name</label>
                <input type="text" placeholder="Full name on card" className="w-full p-3 border border-gray-200 rounded-lg outline-none focus:border-blue-500" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Country or region</label>
                <select className="w-full p-3 border border-gray-200 rounded-lg outline-none bg-white">
                  <option>Pakistan</option>
                  <option>United States</option>
                  <option>United Kingdom</option>
                </select>
              </div>
            </div>

            <button className="w-full bg-[#0070f3] text-white py-4 rounded-lg font-bold text-lg hover:bg-blue-700 transition-all mt-8 shadow-lg active:scale-[0.98]">
              Subscribe
            </button>
            <p className="text-center text-xs text-gray-400 mt-6">
              Powered by <span className="font-bold text-gray-500">stripe</span> | Terms | Privacy
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

// Next.js mein useSearchParams use karne ke liye Suspense zaroori hai
const CheckoutPage = () => (
  <Suspense fallback={<div className="h-screen flex items-center justify-center">Loading...</div>}>
    <CheckoutContent />
  </Suspense>
);

export default CheckoutPage;