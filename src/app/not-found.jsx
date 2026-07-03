import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center px-6 text-center">
      <span className="text-amber-500 text-xs font-semibold tracking-widest uppercase">
        404
      </span>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">
        Page Not Found
      </h2>
      <p className="mt-4 text-gray-400 max-w-md text-sm leading-relaxed">
        The page you are looking for doesn&apos;t exist or has been moved.
      </p>
      <div className="mt-8">
        <Link
          href="/"
          className="px-6 py-3 rounded-lg bg-amber-600 text-white text-sm font-semibold hover:bg-amber-700 transition"
        >
          Go Back Home
        </Link>
      </div>
    </div>
  );
}
