"use client";

import { useEffect } from "react";
import Button from "../components/ui/Button";

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center px-6 text-center">
      <span className="text-amber-500 text-xs font-semibold tracking-widest uppercase">
        Error
      </span>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">
        Something went wrong!
      </h2>
      <p className="mt-4 text-gray-400 max-w-md text-sm leading-relaxed">
        We encountered an error while processing this page. Please try reloading or returning home.
      </p>
      <div className="mt-8 flex gap-4">
        <Button onClick={() => reset()} variant="primary" size="sm">
          Try again
        </Button>
        <Button href="/" variant="outline" size="sm">
          Go Home
        </Button>
      </div>
    </div>
  );
}
