// Skeleton loader shown while "loading" — matches ProductCard's aspect ratio
export default function ProductGridSkeleton() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="animate-pulse">
          <div className="aspect-[3/4] bg-base-300 rounded-xl" />
          <div className="h-3 bg-base-300 mt-3 w-3/4" />
          <div className="h-3 bg-base-300 mt-2 w-1/3" />
        </div>
      ))}
    </div>
  );
}
