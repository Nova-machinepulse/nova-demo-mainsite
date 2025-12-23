import { Suspense } from 'react';
import Hero from "@/components/Hero";
import EventCard from "@/components/EventCard";
import EventSkeleton from "@/components/EventSkeleton";

// 这里的 searchParams 是 Next.js 自动注入的
// src/app/page.tsx

// 1. 更新 Props 类型定义，searchParams 现在是一个 Promise
export default async function HomePage(props: {
  searchParams: Promise<{ q?: string }>;
}) {
  // 2. 必须先 await 才能访问其中的属性
  const searchParams = await props.searchParams;
  const query = searchParams.q || '';

  return (
    <main className="pb-20">
      <Hero />
      <section className="container-custom -mt-10">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-slate-900">
            {query ? `Results for "${query}"` : "Recommended for You"}
          </h2>
        </div>

        {/* 注意：这里的 Suspense key 也要用解包后的 query */}
        <Suspense key={query} fallback={
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => <EventSkeleton key={i} />)}
          </div>
        }>
          <EventList query={query} />
        </Suspense>
      </section>
    </main>
  );
}
// 模拟带过滤的 API 调用
async function EventList({ query }: { query: string }) {
  // 实际开发中这里会是：fetch(`/api/events?q=${query}`)
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/events`, { cache: 'no-store' });
  let events = await res.json();
  // console.log(events);

  // 模拟搜索过滤
  if (query) {
    events = events.filter((e: any) => 
      e.title.includes(query) || e.category.includes(query)
    );
  }

  if (events.length === 0) {
    return (
      <div className="text-center py-20 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
        <p className="text-slate-500">没找到相关活动，换个词试试？</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {events.map((event: any) => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  );
}