import { Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

import Login from "./pages/Login";
import Home from "./pages/Home";

function App() {
  const [isLogin, setIsLogin] = useState(
    localStorage.getItem("login") === "true"
  );

  return (
    <Routes>
      <Route
        path="/login"
        element={
          isLogin ? (
            <Navigate to="/" />
          ) : (
            <Login setIsLogin={setIsLogin} />
          )
        }
      />

      <Route
        path="/"
        element={
          isLogin ? (
            <Home setIsLogin={setIsLogin} />
          ) : (
            <Navigate to="/login" />
          )
        }
      />

      <Route
        path="*"
        element={<Navigate to="/" />}
      />
    </Routes>
  );
}

export default App;