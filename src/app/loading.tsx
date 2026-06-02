import { 
  HeroSkeleton, 
  CourseCardSkeleton, 
  ActivitySkeleton 
} from '../components/dashboard/SkeletonCard';

export default function Loading() {
  return (
    <div id="loading-dashboard" className="flex-1 min-h-screen bg-[#09090B] text-zinc-100 pb-24 md:pb-12">
      {/* Header bar placeholder */}
      <header className="sticky top-0 z-30 bg-[#09090B]/85 border-b border-white/5 py-4 px-6 flex justify-between items-center">
        <div className="flex flex-col gap-2 w-1/3">
          <div className="w-20 h-3 bg-white/5 rounded font-mono" />
          <div className="w-48 h-5 bg-white/10 rounded" />
        </div>
        <div className="w-28 h-8 bg-white/5 rounded-lg border border-white/8" />
      </header>

      {/* Main loading Bento container */}
      <main className="p-6 md:p-8 flex flex-col gap-8 max-w-7xl mx-auto">
        {/* Banner Stats Info skeleton */}
        <div className="w-full h-11 bg-[#111111]/80 border border-white/5 rounded-xl animate-pulse" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          {/* Hero skeleton */}
          <HeroSkeleton />

          {/* Mini Stats Banner skeletons */}
          <div className="col-span-1 md:col-span-2 lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="h-16 bg-[#111111]/80 border border-white/5 rounded-2xl animate-pulse" />
            <div className="h-16 bg-[#111111]/80 border border-white/5 rounded-2xl animate-pulse" />
            <div className="h-16 bg-[#111111]/80 border border-white/5 rounded-2xl animate-pulse" />
          </div>

          {/* Courses grid skeletons */}
          <div className="col-span-1 md:col-span-2 lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <CourseCardSkeleton />
            <CourseCardSkeleton />
            <CourseCardSkeleton />
            <CourseCardSkeleton />
          </div>

          {/* Weekly Activity skeleton */}
          <ActivitySkeleton />
        </div>
      </main>
    </div>
  );
}
