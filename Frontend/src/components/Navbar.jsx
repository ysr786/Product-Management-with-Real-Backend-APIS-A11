import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  // Helper to highlight the active link
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-black/90 backdrop-blur-md border-b border-white/10 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* Logo / Brand */}
        <Link 
          to="/" 
          className="text-2xl font-black tracking-tighter text-white hover:text-blue-400 transition-colors"
        >
          STORE<span className="text-blue-500">.</span>
        </Link>

        {/* Links */}
        <div className="flex items-center gap-8">
          <Link
            to="/"
            className={`text-sm font-medium transition-all duration-200 hover:text-white ${
              isActive("/") ? "text-white underline underline-offset-8 decoration-2 decoration-blue-500" : "text-gray-400"
            }`}
          >
            All Products
          </Link>

          <Link
            to="/add"
            className={`px-4 py-2 rounded-full text-sm font-bold transition-all duration-200 ${
              isActive("/add")
                ? "bg-white text-black"
                : "bg-blue-600 text-white hover:bg-blue-500 shadow-[0_0_15px_rgba(37,99,235,0.4)]"
            }`}
          >
            Add Product
          </Link>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
