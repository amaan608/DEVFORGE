'use client';

import { useState } from 'react';
import PostCard from '@/components/PostCard';
import CreatePost from '@/components/CreatePost';
import Navbar from '@/components/Navbar';

// Mock data
const initialPosts = [
  {
    id: 1,
    caption: 'Beautiful sunset at the beach! 🌅',
    imageUrl: '/placeholder-post.jpg',
    author: {
      id: '2',
      name: 'Jane Doe'
    },
    timeAgo: '2 hours ago',
    likesCount: 42,
    isOwner: false
  },
  {
    id: 2,
    caption: 'Having a great time with friends! 🎉',
    imageUrl: '/placeholder-post2.jpg',
    author: {
      id: '3',
      name: 'John Smith'
    },
    timeAgo: '5 hours ago',
    likesCount: 28,
    isOwner: false
  }
];

export default function FeedPage() {
  const [posts, setPosts] = useState(initialPosts);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const handlePostCreated = (newPost) => {
    setPosts([newPost, ...posts]);
    setShowCreateModal(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar onCreatePost={() => setShowCreateModal(true)} showCreateButton={true} />

      <main className="max-w-2xl mx-auto px-4 py-8">
        <div className="mb-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Feed</h1>
          <button
            onClick={() => setShowCreateModal(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Create Post
          </button>
        </div>

        {posts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No posts yet</p>
            <p className="text-gray-400 mt-2">Be the first to create a post!</p>
          </div>
        ) : (
          <div className="space-y-6">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </main>

      {showCreateModal && (
        <CreatePost
          onClose={() => setShowCreateModal(false)}
          onPostCreated={handlePostCreated}
        />
      )}
    </div>
  );
}
