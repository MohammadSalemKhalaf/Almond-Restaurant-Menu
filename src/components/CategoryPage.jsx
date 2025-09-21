// src/components/CategoryPage.jsx
const CategoryPage = ({ title, description, icon, color }) => {
  return (
    <div
      className={`relative w-full h-full bg-gradient-to-br ${color} overflow-hidden`}
    >
      {/* Animated gradient orbs */}
      <div
        className="absolute top-0 right-0 w-96 h-96 bg-white/20 rounded-full blur-3xl animate-pulse"
        style={{ animationDuration: "4s" }}
      ></div>
      <div
        className="absolute bottom-0 left-0 w-96 h-96 bg-white/20 rounded-full blur-3xl animate-pulse"
        style={{ animationDuration: "5s", animationDelay: "1s" }}
      ></div>

      {/* Pattern overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.4"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
        }}
      ></div>

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-white px-8">
        {/* Icon with animation */}
        <div
          className="text-9xl mb-8 transform transition-transform duration-500 hover:scale-110 animate-bounce"
          style={{ animationDuration: "2s" }}
        >
          {icon}
        </div>

        {/* Title with enhanced typography */}
        <h1 className="text-7xl font-black mb-6 text-center drop-shadow-2xl tracking-tight">
          {title}
        </h1>

        <p className="text-2xl text-white/90 text-center max-w-md font-light tracking-wide">
          {description}
        </p>

        {/* Decorative elements */}
        <div className="mt-12 flex gap-3">
          <div className="w-16 h-0.5 bg-white/50 rounded-full"></div>
          <div className="w-2 h-2 bg-white/70 rounded-full self-center"></div>
          <div className="w-16 h-0.5 bg-white/50 rounded-full"></div>
        </div>

        {/* Item count (would need to be passed as prop) */}
        <div className="mt-8 px-6 py-2 bg-white/20 backdrop-blur-sm rounded-full border border-white/40">
          <p className="text-sm font-medium">Explore our selection</p>
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;
