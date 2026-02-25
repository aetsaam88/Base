"use client";
import React, { useState } from 'react';
import { Mail, Lock, User, Phone, Github, Chrome, Facebook } from 'lucide-react';
import Link from 'next/link';
import { signIn } from 'next-auth/react';

const SignUpPage = () => {
  const [step, setStep] = useState(1); // 1: Form, 2: OTP Verification
  const [formData, setFormData] = useState({
    username: '', email: '', gender: '', phoneNumber: '', password: ''
  });

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    // API call logic yahan ayegi (OTP send karne ke liye)
    setStep(2); 
  };

  return (
    <div className="min-h-screen bg-[#F8FAFF] flex items-center justify-center p-6 pt-28">
      <div className="max-w-[450px] w-full bg-white rounded-[32px] shadow-xl shadow-blue-100/50 p-10 border border-gray-100">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#1D2144] mb-2">Create Account</h1>
          <p className="text-gray-400">Join us to get started!</p>
        </div>

        {step === 1 ? (
          <form onSubmit={handleSignUp} className="space-y-4">
            {/* Username */}
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input type="text" placeholder="Username" required className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all" 
                onChange={(e) => setFormData({...formData, username: e.target.value})} />
            </div>

            {/* Email */}
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input type="email" placeholder="Email Address" required className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all" 
                onChange={(e) => setFormData({...formData, email: e.target.value})} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Gender */}
              <select className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-gray-500"
                onChange={(e) => setFormData({...formData, gender: e.target.value})}>
                <option value="">Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
              {/* Phone */}
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input type="text" placeholder="Phone" className="w-full pl-10 pr-4 py-3 bg-gray-50 border-none rounded-xl outline-none focus:ring-2 focus:ring-blue-500" 
                  onChange={(e) => setFormData({...formData, phoneNumber: e.target.value})} />
              </div>
            </div>

            {/* Password */}
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input type="password" placeholder="Password" required className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all" 
                onChange={(e) => setFormData({...formData, password: e.target.value})} />
            </div>

            <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 mt-4">
              Sign Up
            </button>
          </form>
        ) : (
          <div className="space-y-6 animate-in fade-in zoom-in duration-300">
             <p className="text-center text-gray-600">Enter the 6-digit OTP sent to <br/><b>{formData.email}</b></p>
             <div className="flex justify-between gap-2">
                {[1,2,3,4,5,6].map((i) => (
                  <input key={i} type="text" maxLength={1} className="w-12 h-14 text-center text-2xl font-bold bg-gray-50 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
                ))}
             </div>
             <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold">Verify OTP</button>
          </div>
        )}

        {/* Social Logins */}
        <div className="mt-8">
          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100"></div></div>
            <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-2 text-gray-400">Or continue with</span></div>
          </div>

          <div className="flex justify-center gap-4">
            <button onClick={() => signIn('google')} className="p-3 border border-gray-100 rounded-2xl hover:bg-gray-50 transition-colors"><Chrome size={20} className="text-red-500" /></button>
            <button onClick={() => signIn('github')} className="p-3 border border-gray-100 rounded-2xl hover:bg-gray-50 transition-colors"><Github size={20} className="text-black" /></button>
            <button onClick={() => signIn('facebook')} className="p-3 border border-gray-100 rounded-2xl hover:bg-gray-50 transition-colors"><Facebook size={20} className="text-blue-600" /></button>
          </div>
        </div>

        <p className="text-center text-gray-500 mt-8 text-sm">
          Already have an account? <Link href="/signin" className="text-blue-600 font-bold hover:underline">Sign In</Link>
        </p>
      </div>
    </div>
  );
};

export default SignUpPage;