'use client';
import { useProfile } from '../context/ProfileContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function FinalProfile() {
  const { profile, resetProfile } = useProfile();
  const router = useRouter();

  useEffect(() => {
    if (!profile.name) {
      router.push('/create');
    }
  }, [profile.name, router]);

  if (!profile.name) {
    return null;
  }

  const handleStartOver = () => {
    resetProfile();
    router.push('/create');
  };

  return (
    <div className="min-h-screen bg-white py-12 px-4">
      <div className="max-w-lg mx-auto border border-gray-300 rounded-lg p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">{profile.name}</h1>
          <p className="text-gray-600 mt-1">{profile.email}</p>
        </div>

        <div className="space-y-6">
          {profile.bio && (
            <div className="border border-gray-200 rounded-lg p-4">
              <h3 className="font-semibold text-gray-700 mb-2">About</h3>
              <p className="text-gray-600 leading-relaxed">{profile.bio}</p>
            </div>
          )}

          {profile.skills.length > 0 && (
            <div className="border border-gray-200 rounded-lg p-4">
              <h3 className="font-semibold text-gray-700 mb-3">Skills</h3>
              <div className="flex flex-wrap gap-2">
                {profile.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex gap-3 mt-8">
          <button
            onClick={() => router.push('/review')}
            className="flex-1 bg-gray-600 text-white py-3 rounded-lg hover:bg-gray-700 transition-colors"
          >
            Edit Profile
          </button>
          <button
            onClick={handleStartOver}
            className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Start Over
          </button>
        </div>
      </div>
    </div>
  );
}