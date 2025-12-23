import Image from 'next/image';
import { MapPin, Calendar, Flame } from 'lucide-react';

interface EventProps {
  event: {
    id: string;
    title: string;
    location: string;
    date: string;
    price: string;
    category: string;
    image: string;
    hot?: boolean;
  };
}

export default function EventCard({ event }: EventProps) {
  return (
    <div className="group bg-white rounded-3xl overflow-hidden border border-slate-100 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 cursor-pointer">
      {/* 图片容器 */}
      <div className="relative h-64 w-full overflow-hidden">
        <Image 
          src={event.image} 
          alt={event.title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-700"
        />
        {/* 标签 */}
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-slate-800">
            {event.category}
          </span>
          {event.hot && (
            <span className="bg-orange-500 px-3 py-1 rounded-full text-xs font-bold text-white flex items-center gap-1">
              <Flame size={12} fill="currentColor" /> HOT
            </span>
          )}
        </div>
      </div>

      {/* 文字内容 */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors">
          {event.title}
        </h3>
        
        <div className="space-y-2.5">
          <div className="flex items-center text-slate-500 text-sm">
            <MapPin size={16} className="mr-2 text-slate-400" />
            {event.location}
          </div>
          <div className="flex items-center text-slate-500 text-sm">
            <Calendar size={16} className="mr-2 text-slate-400" />
            {event.date}
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-slate-50 flex justify-between items-center">
          <div className="flex flex-col">
            <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Price</span>
            <span className="text-xl font-black text-slate-900">
              {event.price === 'Free' ? 'Free' : `¥${event.price}`}
            </span>
          </div>
          <button className="bg-slate-900 group-hover:bg-blue-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold transition-all active:scale-95">
          View Details
          </button>
        </div>
      </div>
    </div>
  );
}