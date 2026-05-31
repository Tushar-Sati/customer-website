"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en" className="dark">
      <body className="noise flex min-h-screen flex-col items-center justify-center p-6 text-center" style={{ fontFamily: "system-ui, sans-serif", backgroundColor: "#0b0f19" }}>
        <div className="glass-card max-w-md rounded-3xl p-8 border border-white/5 bg-white/[0.02] backdrop-blur-xl">
          <div className="w-16 h-16 rounded-2xl bg-red-500/10 flex items-center justify-center mx-auto mb-6 text-red-500 text-3xl">
            ⚠️
          </div>
          <h2 className="text-2xl font-bold text-white mb-3">Something went wrong!</h2>
          <p className="text-gray-400 text-sm mb-6 leading-relaxed">
            An unexpected error occurred in our system. If this persists, please contact support.
          </p>
          <div className="flex justify-center gap-4">
            <button
              onClick={() => reset()}
              className="px-6 py-2.5 bg-blue-500 hover:bg-blue-650 text-white font-semibold rounded-xl transition-all cursor-pointer text-sm"
            >
              Try again
            </button>
            <button
              onClick={() => window.location.href = "/"}
              className="px-6 py-2.5 bg-white/5 hover:bg-white/10 text-gray-300 font-semibold rounded-xl transition-all cursor-pointer text-sm border border-white/10"
            >
              Go Home
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
