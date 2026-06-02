export function HeroSkeleton() {
  return (
    <div 
      id="hero-skeleton"
      className="col-span-1 lg:col-span-3 rounded-2xl bg-[#111111]/80 border border-white/5 p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 animate-pulse"
    >
      <div className="flex flex-col gap-4 w-full max-w-lg">
        {/* Floating Tag */}
        <div className="w-40 h-5 bg-white/5 rounded-full" />
        
        {/* Welcome Headline */}
        <div className="flex flex-col gap-2">
          <div className="w-3/4 h-8 bg-white/10 rounded-lg" />
          <div className="w-1/2 h-8 bg-white/10 rounded-lg md:hidden" />
        </div>

        {/* Paragraph lines */}
        <div className="flex flex-col gap-1.5 mt-1">
          <div className="w-full h-4 bg-white/5 rounded" />
          <div className="w-11/12 h-4 bg-white/5 rounded" />
          <div className="w-4/5 h-4 bg-white/5 rounded" />
        </div>

        {/* Rank points */}
        <div className="flex items-center gap-4 mt-2">
          <div className="w-28 h-4 bg-white/5 rounded" />
          <div className="w-1.5 h-1.5 rounded-full bg-white/10" />
          <div className="w-20 h-4 bg-white/5 rounded" />
        </div>
      </div>

      {/* Streak box skeleton */}
      <div className="w-full md:w-56 h-24 bg-white/5 rounded-2xl border border-white/5" />
    </div>
  );
}

export function CourseCardSkeleton() {
  return (
    <div 
      className="rounded-2xl bg-[#111111]/80 border border-white/5 p-5 flex flex-col justify-between h-52 animate-pulse"
    >
      <div className="flex items-center justify-between w-full">
        {/* Icon box */}
        <div className="w-11 h-11 rounded-xl bg-white/10" />
        {/* Badge */}
        <div className="w-24 h-5 bg-white/5 rounded-full" />
      </div>

      <div className="flex flex-col gap-2 mt-4">
        {/* Course Title */}
        <div className="w-10/12 h-5 bg-white/10 rounded" />
        {/* Category Info */}
        <div className="w-6/12 h-3.5 bg-white/5 rounded" />
      </div>

      {/* Progress placeholder */}
      <div className="mt-auto space-y-2 pt-3">
        <div className="flex justify-between">
          <div className="w-10 h-3 bg-white/5 rounded" />
          <div className="w-8 h-3 bg-white/15 rounded" />
        </div>
        <div className="w-full h-2 bg-white/5 rounded-full" />
      </div>
    </div>
  );
}

export function ActivitySkeleton() {
  return (
    <div 
      id="activity-skeleton"
      className="col-span-1 lg:col-span-3 rounded-2xl bg-[#111111]/80 border border-white/5 p-6 flex flex-col justify-between animate-pulse"
    >
      {/* Header Info */}
      <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4">
        <div className="flex items-center gap-3 w-full">
          <div className="w-9 h-9 rounded-lg bg-white/10 shrink-0" />
          <div className="flex flex-col gap-1.5 w-1/2">
            <div className="w-1/2 h-4 bg-white/10 rounded" />
            <div className="w-3/4 h-3 bg-white/5 rounded" />
          </div>
        </div>
      </div>

      {/* Mock Grid blocks */}
      <div className="flex items-start gap-3 mt-1 overflow-hidden">
        {/* Labels column */}
        <div className="flex flex-col gap-2.5 h-[104px] text-xs font-mono text-zinc-500 w-10 shrink-0 select-none">
          <div className="w-8 h-3 bg-white/5 rounded" />
          <div className="w-8 h-3 bg-white/5 rounded" />
          <div className="w-8 h-3 bg-white/5 rounded" />
        </div>

        {/* Contribution grid box container */}
        <div className="grid grid-flow-col gap-1.5 w-full">
          {Array.from({ length: 20 }).map((_, col) => (
            <div key={col} className="flex flex-col gap-1.5 shrink-0">
              {Array.from({ length: 7 }).map((_, r) => (
                <div key={r} className="w-3.5 h-3.5 rounded-[3.5px] bg-white/5 border border-transparent" />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Legend footer skeleton */}
      <div className="flex items-center justify-between mt-4 border-t border-white/5 pt-3">
        <div className="w-24 h-3.5 bg-white/5 rounded" />
        <div className="w-32 h-3.5 bg-white/5 rounded" />
      </div>
    </div>
  );
}
