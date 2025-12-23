"use client"; // 导航栏包含交互逻辑（如移动端菜单），设为客户端组件

import Link from 'next/link';
import { Compass, Search, User, Menu } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="container-custom h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-blue-600 p-1.5 rounded-lg group-hover:rotate-12 transition-transform">
            <Compass className="text-white" size={24} />
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600">
            CityPulse
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/events" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Explore</Link>
          <Link href="/about" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">About</Link>
          <div className="h-4 w-px bg-slate-200 mx-2" />
          <button className="flex items-center gap-2 text-sm font-medium text-slate-700 hover:bg-slate-100 px-3 py-2 rounded-full transition-all">
            <User size={18} />
            Sign In
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <Menu className="text-slate-600" />
        </button>
      </div>
    </nav>
  );
}