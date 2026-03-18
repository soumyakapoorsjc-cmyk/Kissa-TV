import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center">
      <div className="mb-6 text-7xl">📺</div>
      <h1 className="mb-2 text-3xl font-extrabold text-white">
        Story Not Found
      </h1>
      <p className="mb-8 max-w-md text-gray-400">
        The story you&apos;re looking for doesn&apos;t exist or has been
        removed. Discover other amazing stories on KissaTV!
      </p>
      <Link
        href="/"
        className="rounded-2xl bg-accent px-8 py-3 text-sm font-bold text-white transition-all hover:bg-accent-light shadow-lg shadow-accent/30"
      >
        Back to Home
      </Link>
    </div>
  );
}
