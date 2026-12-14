'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';

export default function Profile() {
  const [profile, setProfile] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    const load = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return router.push('/login');
      const { data } = await supabase.from('profiles').select('*').eq('id', session.user.id).single();
      setProfile(data);
    };
    load();
  }, [router]);

  return (
    <div className="min-h-screen p-6 max-w-md mx-auto">
      <h1 className="text-3xl font-bold text-rose-600 mb-6">Your Profile</h1>
      {profile ? (
        <div className="bg-white p-6 rounded-2xl shadow space-y-3">
          <p><strong>Name:</strong> {profile.full_name}</p>
          <p><strong>County:</strong> {profile.county || 'Not set'}</p>
          <p><strong>Bio:</strong> {profile.bio || 'Add a bio'}</p>
          <p className="text-sm text-gray-500">Full profile editor (photos, interests, tribe, religion, mode) coming soon.</p>
        </div>
      ) : (
        <p>Loading...</p>
      )}
      <button onClick={() => router.push('/discover')} className="mt-6 text-rose-600">
        ← Back to Nearby
      </button>
    </div>
  );
}
