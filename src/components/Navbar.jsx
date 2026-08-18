import { useNavigate } from "react-router-dom";

function Navbar({ setIsLogin }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("login");
    setIsLogin(false);
    navigate("/login", { replace: true });
  };

  return (
    <nav className="bg-blue-900 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="text-2xl font-bold">
          Mbappé Profile
        </h1>

        <ul className="hidden md:flex gap-8">
          <li>
            <a href="#home" className="hover:text-yellow-300">
              Home
            </a>
          </li>

          <li>
            <a href="#profile" className="hover:text-yellow-300">
              Profile
            </a>
          </li>
        </ul>

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 px-5 py-2 rounded-lg font-semibold"
        >
          Logout
        </button>

      </div>
    </nav>
  );
}

export default Navbar;