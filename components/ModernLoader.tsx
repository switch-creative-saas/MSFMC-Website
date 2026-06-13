export default function ModernLoader() {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-red-900 via-red-800 to-red-700 flex items-center justify-center z-50">
      <div className="text-center">
        {/* Modern spinner */}
        <div className="relative w-20 h-20 mx-auto mb-8">
          <div className="absolute inset-0 border-4 border-white/20 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-transparent border-t-white rounded-full animate-spin"></div>
          <div
            className="absolute inset-2 border-4 border-transparent border-t-yellow-400 rounded-full animate-spin"
            style={{ animationDirection: "reverse", animationDuration: "1.5s" }}
          ></div>
        </div>

        {/* Loading text */}
        <h2 className="text-2xl font-bold text-white mb-2">Mountain of Solution</h2>
        <p className="text-white/80">Loading your spiritual journey...</p>

        {/* Progress bar */}
        <div className="w-64 h-1 bg-white/20 rounded-full mx-auto mt-6 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-yellow-400 to-white rounded-full animate-pulse"></div>
        </div>
      </div>
    </div>
  )
}
