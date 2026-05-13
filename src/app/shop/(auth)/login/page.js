"use client";

import { useState, useContext } from "react";
import { useRouter } from "next/navigation";
import { login } from "@/services/authService";
import { validateLogin } from "@/utils/validators";
import { AuthContext } from "@/context/AuthProvider";

export default function LoginPage() {
  const router = useRouter();
  const { login: setAuth } = useContext(AuthContext);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [errorServer, setErrorServer] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = { username, password };
    const validateErrors = validateLogin(data);
    setErrors(validateErrors);

    if (Object.keys(validateErrors).length > 0) return;

    try {
      setLoading(true);
      setErrorServer("");

      const res = await login({
  username,
  pass: password
});

// 🔥 LƯU TOKEN (QUAN TRỌNG NHẤT)
localStorage.setItem("token", res.token);

// 🔥 lưu context
setAuth(res);

// 🔥 redirect
if (res.user.user_type === "admin") {
  router.replace("/admin");
} else {
  router.replace("/shop");
}

    } catch (err) {
      setErrorServer(err.message || "Đăng nhập thất bại");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-6 shadow rounded w-96">
        <h2 className="text-xl font-bold mb-4">Đăng nhập</h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full mb-2 p-2 border"
        />
        {errors.username && <p className="text-red-500">{errors.username}</p>}

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-2 p-2 border"
        />
        {errors.password && <p className="text-red-500">{errors.password}</p>}

        {errorServer && <p className="text-red-500">{errorServer}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-500 text-white py-2 mt-2"
        >
          {loading ? "Đang đăng nhập..." : "Đăng nhập"}
        </button>
      </form>
    </div>
  );
}