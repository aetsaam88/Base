"use client";

import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { Facebook, Twitter, Linkedin, MonitorPlay } from 'lucide-react';

const ContactSection: React.FC = () => {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    if (form.current) {
      // EmailJS setup (Account bana kar ye IDs replace karein)
      emailjs.sendForm(
        'YOUR_SERVICE_ID', 
        'YOUR_TEMPLATE_ID', 
        form.current, 
        'YOUR_PUBLIC_KEY'
      )
      .then(() => {
        setStatus('success');
        form.current?.reset();
        setTimeout(() => setStatus('idle'), 5000);
      }, (error) => {
        console.error('Email error:', error.text);
        setStatus('error');
      });
    }
  };

  return (
    <section id="contact" className="py-24 px-4 bg-[#F8FAFF] relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-[#1D2144] mb-4">Let’s Stay Connected</h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Side: Contact Info */}
          <div className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-8 relative overflow-hidden">
            {/* Wave Decoration */}
            <div className="absolute top-6 right-6 text-pink-400 opacity-60">
              <svg width="35" height="18" viewBox="0 0 35 18">
                <path d="M0 9 Q8.75 0 17.5 9 T35 9" fill="transparent" stroke="currentColor" strokeWidth="2" />
              </svg>
            </div>

            <div>
              <h4 className="text-lg font-bold text-[#1D2144] mb-1">Email Address</h4>
              <p className="text-gray-500">support@startup.com</p>
            </div>

            <div>
              <h4 className="text-lg font-bold text-[#1D2144] mb-1">Office Location</h4>
              <p className="text-gray-500">76/A, Green valle, California USA.</p>
            </div>

            <div>
              <h4 className="text-lg font-bold text-[#1D2144] mb-1">Phone Number</h4>
              <p className="text-gray-500">+009 8754 3433 223</p>
            </div>

            <div>
              <h4 className="text-lg font-bold text-[#1D2144] mb-1">Skype Email</h4>
              <p className="text-gray-500">example@yourmail.com</p>
            </div>

            <div className="w-full h-[1px] bg-gray-100 my-2"></div>

            {/* Social Media Icons */}
            <div>
              <h4 className="text-lg font-bold text-[#1D2144] mb-6">Social Media</h4>
              <div className="flex items-center gap-6">
                <a href="#" className="text-gray-400 hover:text-blue-600 transition-all transform hover:scale-110">
                  <Facebook size={22} />
                </a>
                <a href="#" className="text-gray-400 hover:text-blue-400 transition-all transform hover:scale-110">
                  <Twitter size={22} />
                </a>
                <a href="#" className="text-gray-400 hover:text-blue-800 transition-all transform hover:scale-110">
                  <Linkedin size={22} />
                </a>
                <a href="#" className="text-gray-400 hover:text-pink-600 transition-all transform hover:scale-110">
                  <MonitorPlay size={22} />
                </a>
              </div>
            </div>
            
            {/* Bottom Yellow Circle */}
            <div className="absolute -bottom-6 -right-6 w-16 h-16 bg-yellow-400 rounded-full opacity-70"></div>
          </div>

          {/* Right Side: Contact Form */}
          <div className="lg:col-span-2 bg-white p-10 rounded-2xl shadow-sm border border-gray-100 relative">
            {/* Corner Wave Decoration */}
            <div className="absolute -top-10 right-10 text-pink-400 opacity-40 hidden lg:block">
               <svg width="60" height="30" viewBox="0 0 60 30">
                 <path d="M0 15 Q15 0 30 15 T60 15" fill="transparent" stroke="currentColor" strokeWidth="2" />
               </svg>
            </div>

            <form ref={form} onSubmit={sendEmail} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">Full name</label>
                <input required name="from_name" type="text" placeholder="Devid Wonder" className="w-full p-4 bg-gray-50 border border-transparent rounded-xl focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">Email address</label>
                <input required name="from_email" type="email" placeholder="example@gmail.com" className="w-full p-4 bg-gray-50 border border-transparent rounded-xl focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">Phone number</label>
                <input required name="phone_number" type="text" placeholder="+009 3342 3432" className="w-full p-4 bg-gray-50 border border-transparent rounded-xl focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">Subject</label>
                <input required name="subject" type="text" placeholder="Type your subject" className="w-full p-4 bg-gray-50 border border-transparent rounded-xl focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all" />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-semibold text-gray-700">Message</label>
                <textarea required name="message" rows={5} placeholder="Message" className="w-full p-4 bg-gray-50 border border-transparent rounded-xl focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all resize-none"></textarea>
              </div>

              <div className="md:col-span-2 text-center mt-4">
                <button 
                  disabled={status === 'sending'}
                  type="submit" 
                  className={`px-12 py-4 rounded-full font-bold text-white transition-all shadow-lg active:scale-95 ${
                    status === 'sending' ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
                  }`}
                >
                  {status === 'sending' ? 'Sending...' : 'Send Message'}
                </button>
                
                {status === 'success' && <p className="mt-4 text-green-600 font-bold animate-bounce">Email sent successfully! ✅</p>}
                {status === 'error' && <p className="mt-4 text-red-600 font-bold">Failed to send email. Please try again. ❌</p>}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;