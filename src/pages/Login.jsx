import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ setIsLogin }) {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (username === "admin" && password === "12345678") {
      localStorage.setItem("login", "true");
      setIsLogin(true);
      navigate("/", { replace: true });
    } else {
      setError("Username หรือ Password ไม่ถูกต้อง");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-950 via-slate-900 to-black p-6">

      <form
        onSubmit={handleLogin}
        className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-8"
      >
        <h1 className="text-4xl font-bold text-center text-blue-900">
          Login
        </h1>

        <p className="text-center text-gray-500 mt-2 mb-8">
          Mbappé Profile Website
        </p>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full border rounded-lg p-3 mb-4"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border rounded-lg p-3 mb-4"
        />

        {error && (
          <p className="text-red-500 mb-4">
            {error}
          </p>
        )}

        <button
          className="w-full bg-blue-700 hover:bg-blue-800 text-white rounded-lg py-3 font-semibold"
        >
          Login
        </button>

        <div className="mt-8 text-center text-sm text-gray-500">
          <p>Demo Account</p>
          <p><b>Username :</b> admin</p>
          <p><b>Password :</b> 12345678</p>
        </div>

      </form>

    </div>
  );
}

export default Login;