'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function PostCard({ post }) {
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(post.likesCount || 0);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikesCount(isLiked ? likesCount - 1 : likesCount + 1);
  };

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this post?')) {
      alert('Post deleted (not implemented yet)');
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <Link href={`/user/${post.author.id}`} className="flex items-center space-x-3 hover:opacity-80 transition">
          <div className="w-10 h-10 bg-linear-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
            {post.author.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="font-semibold text-gray-900">{post.author.name}</p>
            <p className="text-xs text-gray-500">{post.timeAgo}</p>
          </div>
        </Link>

        {post.isOwner && (
          <button
            onClick={handleDelete}
            className="text-red-600 hover:text-red-700 text-sm font-medium"
          >
            Delete
          </button>
        )}
      </div>

      {/* Image */}
      <div className="relative w-full h-96 bg-gray-100">
        {post.imageUrl ? (
          <Image
            src={post.imageUrl}
            alt={post.caption}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 672px"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            📷 Image
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="p-4">
        <button
          onClick={handleLike}
          className="flex items-center space-x-2"
        >
          <span className="text-2xl">
            {isLiked ? '❤️' : '🤍'}
          </span>
          <span className="font-semibold text-gray-900">
            {likesCount} {likesCount === 1 ? 'like' : 'likes'}
          </span>
        </button>

        <div className="mt-3">
          <p className="text-gray-900">
            <span className="font-semibold mr-2">{post.author.name}</span>
            {post.caption}
          </p>
        </div>
      </div>
    </div>
  );
}
