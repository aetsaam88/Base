"use client";
import React from 'react';
import { Facebook, Twitter, Linkedin, MonitorPlay, Send } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="pt-20 pb-10 p-20 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-20">
          
          {/* Brand Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-[#4E6BFF] rounded-lg flex items-center justify-center text-white">
                <span className="font-bold text-xl">⚡</span>
              </div>
              <span className="text-2xl font-bold text-[#1D2144]">Base</span>
            </div>
            <p className="text-gray-500 mb-8 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>
            <div className="flex gap-4 text-gray-300">
              <Facebook size={18} className="hover:text-blue-600 cursor-pointer transition-colors" />
              <Twitter size={18} className="hover:text-blue-400 cursor-pointer transition-colors" />
              <Linkedin size={18} className="hover:text-blue-800 cursor-pointer transition-colors" />
              <MonitorPlay size={18} className="hover:text-pink-600 cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-[#1D2144] mb-6">Quick Links</h4>
            <ul className="space-y-4 text-gray-500">
              <li className="hover:text-blue-600 cursor-pointer transition-colors">Home</li>
              <li className="hover:text-blue-600 cursor-pointer transition-colors">Product</li>
              <li className="flex items-center gap-2">
                Hiring <span className="text-[10px] bg-[#1AD598] text-white px-2 py-0.5 rounded-full uppercase font-bold">Hiring</span>
              </li>
              <li className="hover:text-blue-600 cursor-pointer transition-colors">Pricing</li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold text-[#1D2144] mb-6">Services</h4>
            <ul className="space-y-4 text-gray-500">
              <li className="hover:text-blue-600 cursor-pointer transition-colors">Web Development</li>
              <li className="hover:text-blue-600 cursor-pointer transition-colors">Graphics Design</li>
              <li className="hover:text-blue-600 cursor-pointer transition-colors">Digital Marketing</li>
              <li className="hover:text-blue-600 cursor-pointer transition-colors">Ui/Ux Design</li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-bold text-[#1D2144] mb-6">Support</h4>
            <ul className="space-y-4 text-gray-500">
              <li className="hover:text-blue-600 cursor-pointer transition-colors">Company</li>
              <li className="hover:text-blue-600 cursor-pointer transition-colors">Press media</li>
              <li className="hover:text-blue-600 cursor-pointer transition-colors">Our Blog</li>
              <li className="hover:text-blue-600 cursor-pointer transition-colors">Contact Us</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-1">
            <h4 className="text-lg font-bold text-[#1D2144] mb-6">Newsletter</h4>
            <p className="text-gray-500 mb-6">Subscribe to receive future updates</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Email address" 
                className="w-full p-4 pr-12 bg-gray-50 border border-gray-100 rounded-full focus:outline-none focus:border-blue-500 transition-all"
              />
              <button className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-600 transition-colors">
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400 text-sm">
          <div className="flex gap-8">
            <span className="hover:text-blue-600 cursor-pointer">English</span>
            <span className="hover:text-blue-600 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-blue-600 cursor-pointer">Support</span>
          </div>
          <p>© 2025 Base. All rights reserved</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;