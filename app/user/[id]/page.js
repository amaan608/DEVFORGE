'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import PostCard from '@/components/PostCard';

export default function UserPage({ params }) {
  const mockUser = {
    name: `User ${params.id}`,
    id: params.id
  };

  const [posts] = useState([]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-2xl mx-auto px-4 py-8 space-y-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center space-x-4">
            <div className="w-20 h-20 bg-linear-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-2xl">
              {params.id.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900">{mockUser.name}</h2>
              <div className="mt-2 flex gap-4 text-sm text-gray-500">
                <span>{posts.length} {posts.length === 1 ? 'post' : 'posts'}</span>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Posts</h2>
          {posts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No posts</p>
            </div>
          ) : (
            <div className="space-y-6">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
