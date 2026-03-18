export default function StoryLoading() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero shimmer */}
      <div className="shimmer h-[50vh] max-h-[400px] w-full" />

      <div className="px-4 -mt-20">
        <div className="shimmer mb-3 h-6 w-32 rounded-full" />
        <div className="shimmer mb-2 h-8 w-64 rounded-lg" />
        <div className="shimmer mb-1 h-4 w-48 rounded" />
        <div className="shimmer mb-4 h-16 w-full rounded-lg" />
        <div className="shimmer mb-6 h-14 w-full rounded-2xl" />

        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="shimmer h-16 w-full rounded-xl" />
          ))}
        </div>
      </div>
    </div>
  );
}
