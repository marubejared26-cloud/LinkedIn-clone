'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-primary">LinkedIn Clone</h1>
            <div className="space-x-4">
              <Link href="/login" className="text-gray-600 hover:text-primary">
                Login
              </Link>
              <Link href="/register" className="bg-primary text-white px-6 py-2 rounded-full">
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Welcome to LinkedIn Clone
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Connect with professionals, share your journey, and discover opportunities.
          </p>
          <Link
            href="/register"
            className="inline-block bg-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700">
            Get Started
          </Link>
        </div>
      </div>
    </main>
  );
}
