'use client';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-6 text-center">
      <h2 className="text-3xl font-bold">404 - Card or Page Not Found</h2>
      <p className="mt-2 text-neutral-500">The requested resource could not be found.</p>
      <a href="/" className="mt-6 rounded-2xl bg-[#0a0a0a] px-5 py-2.5 text-sm font-semibold text-white">
        Return to Studio
      </a>
    </div>
  );
}
