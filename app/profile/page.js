'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import PostCard from '@/components/PostCard';
import ProfileCard from '@/components/ProfileCard';

// Mock user data
const mockUser = {
  name: 'User Name',
  email: 'user@example.com'
};

// Mock posts
const mockPosts = [
  {
    id: 1,
    caption: 'My first post! 🎉',
    imageUrl: '/placeholder-my-post.jpg',
    author: {
      id: '1',
      name: 'User Name'
    },
    timeAgo: '1 day ago',
    likesCount: 15,
    isOwner: true
  }
];

export default function ProfilePage() {
  const [posts] = useState(mockPosts);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-2xl mx-auto px-4 py-8 space-y-6">
        <ProfileCard user={mockUser} postsCount={posts.length} />

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">My Posts</h2>

          {posts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No posts yet</p>
              <p className="text-gray-400 mt-2">Head to the feed to create your first post!</p>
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
