import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center px-6">
        <div className="mb-4 text-xl text-muted-foreground">📺</div>
        <h1 className="font-display font-extrabold text-foreground text-3xl mb-2">
          Story Not Found
        </h1>
        <p className="text-muted-foreground font-body text-sm mb-6 max-w-md">
          The story you&apos;re looking for doesn&apos;t exist or has been
          removed. Discover other amazing stories on KissaTV!
        </p>
        <Link
          href="/"
          className="inline-block py-3.5 px-8 rounded-xl bg-primary text-primary-foreground font-display font-bold text-base"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
