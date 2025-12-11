'use client';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="max-w-md w-full border border-gray-300 rounded-lg p-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Profile Manager
        </h1>
        <Link
          href="/create"
          className="inline-block w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700 transition-colors font-medium"
        >
          Start Creating Profile
        </Link>
      </div>
    </div>
  );
}
