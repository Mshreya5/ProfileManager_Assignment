'use client';
import { useState, useEffect } from 'react';
import { useProfile } from '../context/ProfileContext';
import { useRouter } from 'next/navigation';

export default function ReviewProfile() {
  const { profile, updateProfile } = useProfile();
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({});

  useEffect(() => {
    setEditData({
      ...profile,
      skills: profile.skills.join(', ')
    });
  }, [profile]);

  useEffect(() => {
    if (!profile.name) {
      router.push('/create');
    }
  }, [profile.name, router]);

  const handleSave = () => {
    updateProfile({
      ...editData,
      skills: editData.skills.split(',').map(s => s.trim()).filter(s => s)
    });
    setIsEditing(false);
  };

  const handleFinalize = () => {
    router.push('/profile');
  };

  if (!profile.name) {
    return null;
  }

  return (
    <div className="min-h-screen bg-white py-12 px-4">
      <div className="max-w-md mx-auto border border-gray-300 rounded-lg p-6">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">Review Profile</h1>
        
        {!isEditing ? (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-600">Name</label>
              <p className="text-lg text-gray-800">{profile.name}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600">Email</label>
              <p className="text-lg text-gray-800">{profile.email}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600">Bio</label>
              <p className="text-lg text-gray-800">{profile.bio || 'No bio provided'}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600">Skills</label>
              <div className="flex flex-wrap gap-2 mt-1">
                {profile.skills.map((skill, index) => (
                  <span key={index} className="bg-blue-600 text-white px-2 py-1 rounded text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex gap-2 pt-4">
              <button
                onClick={() => setIsEditing(true)}
                className="flex-1 bg-gray-600 text-white py-2 rounded hover:bg-gray-700 transition-colors"
              >
                Edit
              </button>
              <button
                onClick={handleFinalize}
                className="flex-1 bg-green-600 text-white py-2 rounded hover:bg-green-700 transition-colors"
              >
                Finalize Profile
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700">Name</label>
              <input
                type="text"
                value={editData.name}
                onChange={(e) => setEditData({...editData, name: e.target.value})}
                className="w-full border border-gray-300 rounded px-3 py-2 focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700">Email</label>
              <input
                type="email"
                value={editData.email}
                onChange={(e) => setEditData({...editData, email: e.target.value})}
                className="w-full border border-gray-300 rounded px-3 py-2 focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700">Bio</label>
              <textarea
                value={editData.bio}
                onChange={(e) => setEditData({...editData, bio: e.target.value})}
                className="w-full border border-gray-300 rounded px-3 py-2 h-20 focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700">Skills</label>
              <input
                type="text"
                value={editData.skills}
                onChange={(e) => setEditData({...editData, skills: e.target.value})}
                className="w-full border border-gray-300 rounded px-3 py-2 focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div className="flex gap-2 pt-4">
              <button
                onClick={() => setIsEditing(false)}
                className="flex-1 bg-gray-500 text-white py-2 rounded hover:bg-gray-600 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition-colors"
              >
                Save Changes
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}