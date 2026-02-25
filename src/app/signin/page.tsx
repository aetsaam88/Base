"use client";
import React from 'react';
import { Mail, Lock, Github, Chrome, Facebook } from 'lucide-react';
import Link from 'next/link';
import { signIn } from 'next-auth/react';

const SignInPage = () => {
  return (
    <div className="min-h-screen bg-[#F8FAFF] flex items-center justify-center p-6 pt-28">
      <div className="max-w-[450px] w-full bg-white rounded-[32px] shadow-xl shadow-blue-100/50 p-10 border border-gray-100">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#1D2144] mb-2">Welcome Back</h1>
          <p className="text-gray-400">Enter your details to login</p>
        </div>

        <form className="space-y-4">
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input type="email" placeholder="Email Address" className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
          </div>

          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input type="password" placeholder="Password" className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
          </div>

          <div className="text-right text-sm">
            <a href="#" className="text-blue-600 hover:underline">Forgot password?</a>
          </div>

          <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-200 mt-4">
            Sign In
          </button>
        </form>

        <div className="mt-8">
          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100"></div></div>
            <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-2 text-gray-400">Social Login</span></div>
          </div>
          <div className="flex justify-center gap-4">
            <button onClick={() => signIn('google')} className="p-3 border border-gray-100 rounded-2xl hover:bg-gray-50"><Chrome size={20} className="text-red-500"/></button>
            <button onClick={() => signIn('github')} className="p-3 border border-gray-100 rounded-2xl hover:bg-gray-50"><Github size={20}/></button>
            <button onClick={() => signIn('facebook')} className="p-3 border border-gray-100 rounded-2xl hover:bg-gray-50"><Facebook size={20} className="text-blue-600"/></button>
          </div>
        </div>

        <p className="text-center text-gray-500 mt-8 text-sm">
          Don't have an account? <Link href="/signup" className="text-blue-600 font-bold hover:underline">Sign Up</Link>
        </p>
      </div>
    </div>
  );
};

export default SignInPage;