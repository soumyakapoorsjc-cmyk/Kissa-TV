export default function Loading() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center">
        <div className="h-10 w-10 animate-spin rounded-full border-3 border-primary border-t-transparent mx-auto" />
        <p className="text-muted-foreground font-body text-sm mt-3">
          Loading...
        </p>
      </div>
    </div>
  );
}
