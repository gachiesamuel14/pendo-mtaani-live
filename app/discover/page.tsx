'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';

interface NearbyUser {
  id: string;
  full_name: string;
  age: number;
  bio: string;
  avatar_url: string;
  county: string;
  distance_meters: number;
}

export default function Discover() {
  const [users, setUsers] = useState<NearbyUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [locationStatus, setLocationStatus] = useState('Requesting location...');
  const router = useRouter();

  useEffect(() => {
    const checkAuthAndLoad = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        router.push('/login');
        return;
      }

      if (!navigator.geolocation) {
        setLocationStatus('Geolocation not supported');
        setLoading(false);
        return;
      }

      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          setLocationStatus(`Location: ${latitude.toFixed(4)}, ${longitude.toFixed(4)}`);

          // Update own location
          await supabase.from('profiles').update({
            latitude,
            longitude,
            location: `POINT(${longitude} ${latitude})`,
          }).eq('id', session.user.id);

          // Fetch nearby
          const { data, error } = await supabase.rpc('nearby_users', {
            user_lat: latitude,
            user_lng: longitude,
            max_distance_meters: 100000,
            limit_count: 20,
          });

          if (!error && data) {
            setUsers(data);
          } else {
            // Fallback demo data if no real users yet
            setUsers([
              { id: '1', full_name: 'Amina from Nairobi', age: 26, bio: 'Love hiking and Sheng banter', avatar_url: '', county: 'Nairobi', distance_meters: 2500 },
              { id: '2', full_name: 'Brian from Mombasa', age: 29, bio: 'Coastal vibes, professional mode', avatar_url: '', county: 'Mombasa', distance_meters: 45000 },
            ]);
          }
          setLoading(false);
        },
        () => {
          setLocationStatus('Location permission denied. Showing demo profiles.');
          setUsers([
            { id: '1', full_name: 'Demo User Nairobi', age: 25, bio: 'Nearby match demo', avatar_url: '', county: 'Nairobi', distance_meters: 5000 },
          ]);
          setLoading(false);
        }
      );
    };

    checkAuthAndLoad();
  }, [router]);

  const handleLike = async (likedId: string) => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) return;
    await supabase.from('likes').insert({ liker_id: session.user.id, liked_id: likedId });
    // Simple feedback
    alert('Liked! Check matches later for mutual likes.');
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading nearby people...</div>;
  }

  return (
    <div className="min-h-screen p-6 max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-rose-600">Nearby</h1>
        <button onClick={() => supabase.auth.signOut().then(() => router.push('/'))} className="text-sm text-gray-600">
          Logout
        </button>
      </div>
      <p className="text-sm text-gray-500 mb-6">{locationStatus}</p>

      {users.length === 0 ? (
        <p className="text-center text-gray-600">No nearby users yet. Invite friends!</p>
      ) : (
        <div className="space-y-4">
          {users.map((user) => (
            <div key={user.id} className="bg-white rounded-2xl shadow p-5 flex gap-4 items-center">
              <div className="w-16 h-16 rounded-full bg-rose-200 flex items-center justify-center text-2xl font-bold text-rose-700">
                {user.full_name.charAt(0)}
              </div>
              <div className="flex-1">
                <h2 className="font-bold text-lg">{user.full_name}, {user.age}</h2>
                <p className="text-sm text-gray-600">{user.county} • {(user.distance_meters / 1000).toFixed(1)} km away</p>
                <p className="text-sm mt-1">{user.bio}</p>
              </div>
              <button
                onClick={() => handleLike(user.id)}
                className="bg-rose-600 text-white px-4 py-2 rounded-full text-sm font-semibold"
              >
                Like
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="mt-8 text-center text-sm text-gray-500">
        Filters, full swipe UI, chat, and profile editor coming next. Set up Supabase to see real data.
      </div>
    </div>
  );
}
