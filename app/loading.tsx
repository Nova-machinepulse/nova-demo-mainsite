import EventSkeleton from "@/components/EventSkeleton";

export default function Loading() {
  return (
    <main className="pb-20">
      {/* Hero 区域的占位（可以保持高度一致） */}
      <div className="container-custom py-20 lg:py-32">
        <div className="max-w-3xl space-y-6">
          <div className="h-16 md:h-24 bg-slate-200 rounded-2xl w-full animate-pulse" />
          <div className="h-16 md:h-24 bg-slate-200 rounded-2xl w-2/3 animate-pulse" />
          <div className="h-20 bg-slate-100 rounded-2xl w-full mt-10 animate-pulse" />
        </div>
      </div>

      {/* 列表区域的占位 */}
      <section className="container-custom -mt-10">
        <div className="flex items-center justify-between mb-10">
          <div className="space-y-2">
            <div className="h-8 bg-slate-200 rounded-md w-48 animate-pulse" />
            <div className="h-1.5 bg-blue-100 rounded-full w-12" />
          </div>
          <div className="flex gap-4">
            <div className="h-10 bg-slate-100 rounded-full w-24 animate-pulse" />
            <div className="h-10 bg-slate-100 rounded-full w-24 animate-pulse" />
          </div>
        </div>

        {/* 骨架屏网格：生成 6 个占位卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[...Array(6)].map((_, i) => (
            <EventSkeleton key={i} />
          ))}
        </div>
      </section>
    </main>
  );
}