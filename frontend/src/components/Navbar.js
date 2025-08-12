import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="container mx-auto flex justify-between items-center px-4 py-3">
        <h1 className="font-bold text-xl tracking-wide">TaskFlow</h1>
        <div className="space-x-4 flex items-center">
          {token ? (
            <>
              <Link
                to="/dashboard"
                className="hover:text-yellow-300 transition font-medium"
              >
                Dashboard
              </Link>
              <button
                onClick={logout}
                className="bg-red-500 hover:bg-red-600 transition px-4 py-2 rounded-lg font-medium shadow-sm"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="hover:text-yellow-300 transition font-medium"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-4 py-2 rounded-lg font-medium shadow-sm transition"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>

  );
}
