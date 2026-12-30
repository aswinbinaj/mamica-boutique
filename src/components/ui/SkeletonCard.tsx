export function SkeletonCard() {
  return (
    <div className="animate-pulse">
      <div className="aspect-[3/4] w-full bg-[#efebe2]" />
      <div className="mt-3 h-4 w-3/4 mx-auto bg-[#efebe2]" />
      <div className="mt-2 h-3.5 w-1/3 mx-auto bg-[#efebe2]" />
    </div>
  );
}
