'use client';

export default function GlobalError({ error, reset }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col items-center justify-center bg-[#f5f4f2] p-6 text-center font-sans text-[#0a0a0a]">
        <h2 className="text-2xl font-bold">Something went wrong</h2>
        <p className="mt-2 text-sm text-neutral-600">{error?.message || 'An unexpected error occurred.'}</p>
        <button
          type="button"
          onClick={() => reset()}
          className="mt-6 rounded-2xl bg-[#0a0a0a] px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#151515]"
        >
          Try again
        </button>
      </body>
    </html>
  );
}
