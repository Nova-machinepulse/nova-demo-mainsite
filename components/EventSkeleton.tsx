export default function EventSkeleton() {
    return (
      <div className="bg-white rounded-3xl overflow-hidden border border-slate-100 p-0 shadow-sm animate-pulse">
        {/* 图片占位 */}
        <div className="h-64 w-full bg-slate-200" />
        
        {/* 内容占位 */}
        <div className="p-6 space-y-4">
          <div className="h-6 bg-slate-200 rounded-md w-3/4" />
          
          <div className="space-y-2">
            <div className="h-4 bg-slate-100 rounded-md w-1/2" />
            <div className="h-4 bg-slate-100 rounded-md w-1/3" />
          </div>
  
          <div className="pt-6 border-t border-slate-50 flex justify-between items-center">
            <div className="space-y-1">
              <div className="h-3 bg-slate-100 rounded-md w-8" />
              <div className="h-6 bg-slate-200 rounded-md w-16" />
            </div>
            <div className="h-10 bg-slate-200 rounded-xl w-24" />
          </div>
        </div>
      </div>
    );
  }