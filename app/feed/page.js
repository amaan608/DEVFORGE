export default function FeedPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-xl font-bold text-gray-900">
              📸 PostingApp
            </div>
            <div className="flex items-center space-x-4">
              <button className="px-4 py-2 text-sm font-medium text-blue-600 hover:text-blue-700">
                + Create
              </button>
              <button className="px-4 py-2 text-sm font-medium text-red-600 hover:text-red-700 border border-red-200 rounded-lg">
                Sign out
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-2xl mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Feed</h1>
        </div>

        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No posts yet</p>
          <p className="text-gray-400 mt-2">Posts will appear here!</p>
        </div>
      </main>
    </div>
  );
}
