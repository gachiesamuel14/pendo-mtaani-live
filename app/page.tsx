import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 py-12 text-center">
      <div className="max-w-2xl">
        <h1 className="text-5xl md:text-7xl font-extrabold bg-gradient-to-r from-rose-600 to-orange-500 bg-clip-text text-transparent mb-4">
          Pendo Mtaani
        </h1>
        <p className="text-xl md:text-2xl text-gray-700 mb-2">
          Love in your neighborhood
        </p>
        <p className="text-lg text-gray-600 mb-10">
          Location-based matchmaking for Kenyans. Find people nearby in Nairobi, Mombasa, Kisumu, Kiambu and more.
          Match by county, distance, interests, tribe, religion & lifestyle.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link
            href="/signup"
            className="px-8 py-4 bg-rose-600 hover:bg-rose-700 text-white font-semibold rounded-full shadow-lg transition"
          >
            Get Started
          </Link>
          <Link
            href="/login"
            className="px-8 py-4 border-2 border-rose-600 text-rose-600 hover:bg-rose-50 font-semibold rounded-full transition"
          >
            Log In
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div className="bg-white/80 backdrop-blur p-6 rounded-2xl shadow">
            <h3 className="font-bold text-lg mb-2">📍 Nearby Matches</h3>
            <p className="text-gray-600 text-sm">Share your location and discover people close to you by GPS or county.</p>
          </div>
          <div className="bg-white/80 backdrop-blur p-6 rounded-2xl shadow">
            <h3 className="font-bold text-lg mb-2">👤 Profiles & Filters</h3>
            <p className="text-gray-600 text-sm">Filter by age, tribe, religion, interests, student/professional/church mode.</p>
          </div>
          <div className="bg-white/80 backdrop-blur p-6 rounded-2xl shadow">
            <h3 className="font-bold text-lg mb-2">💬 Chat Safely</h3>
            <p className="text-gray-600 text-sm">Match, then chat in real-time. Report and block features for safety.</p>
          </div>
        </div>

        <p className="mt-12 text-sm text-gray-500">
          Built for Kenya • M-Pesa ready • Sheng vibes welcome
        </p>
      </div>
    </main>
  );
}
