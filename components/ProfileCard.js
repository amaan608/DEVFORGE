export default function ProfileCard({ user, postsCount = 0 }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6">
      <div className="flex items-center space-x-4">
        <div className="w-20 h-20 bg-linear-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-2xl">
          {user.name.charAt(0).toUpperCase()}
        </div>
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-gray-900">{user.name}</h2>
          <p className="text-gray-600">{user.email}</p>
          <div className="mt-2 flex gap-4 text-sm text-gray-500">
            <span>{postsCount} {postsCount === 1 ? 'post' : 'posts'}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
