const SkeletonBlock = ({ className }) => (
  <div className={`animate-pulse rounded-full bg-gray-200 dark:bg-gray-700 ${className}`} />
)

export const CategoryCardSkeleton = () => (
  <article className="rounded-3xl bg-white p-6 shadow-[0_8px_26px_rgba(0,0,0,0.08)]">
    <div className="flex flex-col items-center text-center">
      <SkeletonBlock className="h-30 w-30" />
      <SkeletonBlock className="mt-6 h-6 w-32" />
      <SkeletonBlock className="mt-3 h-4 w-24" />
    </div>
  </article>
)

export const DailyBestSellCardSkeleton = () => (
  <article className="overflow-hidden rounded-2xl border border-[#efefef] bg-white p-4 shadow-sm">
    <div role="status" className="animate-pulse">
      <div className="h-50 w-full rounded-xl bg-gray-200 dark:bg-gray-700" />
    </div>
    <div className="mt-4 space-y-3">
      <SkeletonBlock className="h-3 w-18" />
      <SkeletonBlock className="h-5 w-full" />
      <SkeletonBlock className="h-5 w-4/5" />
      <SkeletonBlock className="h-4 w-20" />
      <div className="flex gap-2 pt-1">
        <SkeletonBlock className="h-5 w-16" />
        <SkeletonBlock className="h-5 w-12" />
      </div>
      <SkeletonBlock className="h-2 w-full" />
      <div className="animate-pulse rounded-xl bg-gray-200 dark:bg-gray-700 h-11 w-full" />
    </div>
  </article>
)

export const StandoutDishSkeleton = () => (
  <article className="rounded-[26px] bg-white px-8 pb-10 pt-9 shadow-[0_18px_45px_rgba(0,0,0,0.06)]">
    <div className="flex justify-center">
      <SkeletonBlock className="h-56 w-56" />
    </div>
    <div className="mt-8 space-y-3">
      <SkeletonBlock className="h-6 w-40" />
      <SkeletonBlock className="h-4 w-full" />
      <SkeletonBlock className="h-4 w-5/6" />
    </div>
  </article>
)

export const DealCardSkeleton = () => (
  <article className="relative pb-26">
    <div role="status" className="animate-pulse rounded-[26px] bg-gray-200 dark:bg-gray-700 h-87.5 w-full" />
    <div className="absolute -bottom-18 left-7 right-7 rounded-[20px] bg-white p-7 shadow-[0_18px_35px_rgba(0,0,0,0.08)]">
      <SkeletonBlock className="h-6 w-full" />
      <SkeletonBlock className="mt-2 h-6 w-4/5" />
      <SkeletonBlock className="mt-4 h-4 w-18" />
      <SkeletonBlock className="mt-3 h-4 w-28" />
      <div className="mt-6 flex items-center justify-between gap-3">
        <div className="flex gap-2">
          <SkeletonBlock className="h-5 w-16" />
          <SkeletonBlock className="h-5 w-12" />
        </div>
        <div className="animate-pulse rounded-lg bg-gray-200 dark:bg-gray-700 h-10 w-24" />
      </div>
    </div>
  </article>
)
