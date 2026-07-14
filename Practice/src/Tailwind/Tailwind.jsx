function Tailwind() {
  return (
    <>
      <div className="min-h-screen bg-linear-to-br from-blue-400 to-purple-600 flex items-center justify-center p-8">
        {/* Main Card */}
        <div
          className="max-w-md w-full bg-white rounded-2xl shadow-2xl overflow-hidden 
                    transform transition-all hover:scale-105 duration-300"
        >
          {/* Cover Image */}
          <div className="h-48 bg-linear-to-r from-pink-500 to-purple-500 relative">
            {/* Avatar */}
            <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2">
              <div
                className="w-24 h-24 rounded-full border-4 border-white 
                          bg-gray-300 flex items-center justify-center text-4xl"
              >
                👤
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="pt-16 pb-8 px-6 text-center">
            {/* Name & Title */}
            <h2 className="text-2xl font-bold text-gray-800">Ahmad</h2>
            <p className="text-gray-500 text-sm mt-1">Full Stack Developer</p>

            {/* Bio */}
            <p className="text-gray-600 text-sm mt-3 px-4">
               Developer with 5 years of experience building web
              applications.
            </p>

            {/* Stats */}
            <div className="flex justify-around mt-6 pt-6 border-t border-gray-200">
              <div>
                <p className="text-2xl font-bold text-gray-800">1.2K</p>
                <p className="text-xs text-gray-500">Followers</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">850</p>
                <p className="text-xs text-gray-500">Following</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">345</p>
                <p className="text-xs text-gray-500">Posts</p>
              </div>
            </div>

            {/* Skills Tags */}
            <div className="flex flex-wrap justify-center gap-2 mt-4">
              <span className="px-3 py-1 bg-blue-100 text-blue-600 text-sm rounded-full">
                React
              </span>
              <span className="px-3 py-1 bg-green-100 text-green-600 text-sm rounded-full">
                Next.js
              </span>
              <span className="px-3 py-1 bg-purple-100 text-purple-600 text-sm rounded-full">
                Tailwind
              </span>
              <span className="px-3 py-1 bg-red-100 text-red-600 text-sm rounded-full">
                TypeScript
              </span>
            </div>

            {/* Buttons */}
            <div className="flex gap-3 mt-6">
              <button
                className="flex-1 bg-blue-500 text-white py-2 rounded-lg 
                            hover:bg-blue-600 transition font-semibold"
              >
                Follow
              </button>
              <button
                className="flex-1 border-2 border-blue-500 text-blue-500 py-2 rounded-lg 
                            hover:bg-blue-500 hover:text-white transition font-semibold"
              >
                Message
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default Tailwind;
