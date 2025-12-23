"use client";

import { Search, MapPin, Calendar } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';

export default function Hero() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  // 初始化状态为 URL 中的值，确保刷新后还在
  const [query, setQuery] = useState(searchParams.get('q') || '');

  const handleSearch = () => {
    const params = new URLSearchParams(searchParams.toString());
    if (query) {
      params.set('q', query);
    } else {
      params.delete('q');
    }
    // 推送到当前路径，带上搜索参数
    router.push(`/?${params.toString()}`, { scroll: false });
  };

  return (
    <section className="container-custom py-20 lg:py-32 relative">
      <div className="max-w-3xl">
        <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 mb-6">
          Discover your <span className="text-blue-600">next adventure</span>
        </h1>
        
        {/* 搜索区域 */}
        <div className="p-2 bg-white rounded-2xl shadow-2xl border border-slate-100 flex flex-col md:flex-row gap-2 mt-10">
          <div className="flex-[1.5] flex items-center px-4 py-3 gap-3 border-b md:border-b-0 md:border-r border-slate-100">
            <Search className="text-blue-500" size={20} />
            <input 
              type="text" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="Search for events by name or type..." 
              className="bg-transparent outline-none w-full text-slate-700" 
            />
          </div>
          <div className="flex-1 flex items-center px-4 py-3 gap-3">
            <MapPin className="text-slate-400" size={20} />
            <span className="text-slate-500 text-sm">All City</span>
          </div>
          <button 
            onClick={handleSearch}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold transition-all active:scale-95"
          >
            Search
          </button>
        </div>
      </div>
    </section>
  );
}