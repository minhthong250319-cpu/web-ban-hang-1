"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { validateRegister } from "@/utils/validators";
import { register } from "@/services/authService";

export default function RegisterForm() {
  const router = useRouter();

  // State cho form
  const [username, setUsername] = useState("");
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [confirm_password, setConfirmPassword] = useState("");

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate input
    const validateErrors = validateRegister({
      username,
      fullname,
      email,
      pass,
      confirm_password,
    });
    setErrors(validateErrors);

    if (Object.keys(validateErrors).length > 0) return; // còn lỗi thì dừng

    try {
      setLoading(true);
      setErrors({});

      // Gọi API đăng ký
      await register({ username, fullname, email, pass });

      setSuccess("Đăng ký thành công! Chuyển hướng sau 1.5s...");
      
      // Reset form
      setUsername("");
      setFullname("");
      setEmail("");
      setPass("");
      setConfirmPassword("");

      // Chuyển hướng sang login sau 1.5s
      setTimeout(() => {
        router.push("/shop/login");
      }, 1500);
    } catch (err) {
      // Hiển thị lỗi server
      setErrors({ message: err?.response?.data?.error || "Lỗi server" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md"
      >
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Đăng ký tài khoản</h2>

        {/* Username */}
        <div className="mb-4">
          <label htmlFor="username" className="block text-gray-700 font-medium mb-1">Username</label>
          <input
            type="text"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          {errors.username && <p className="text-red-500 text-sm mt-1">{errors.username}</p>}
        </div>

        {/* Fullname */}
        <div className="mb-4">
          <label htmlFor="fullname" className="block text-gray-700 font-medium mb-1">Fullname</label>
          <input
            type="text"
            id="fullname"
            value={fullname}
            onChange={(e) => setFullname(e.target.value)}
            className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          {errors.fullname && <p className="text-red-500 text-sm mt-1">{errors.fullname}</p>}
        </div>

        {/* Email */}
        <div className="mb-4">
          <label htmlFor="email" className="block text-gray-700 font-medium mb-1">Email</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
        </div>

        {/* Password */}
        <div className="mb-4">
          <label htmlFor="pass" className="block text-gray-700 font-medium mb-1">Password</label>
          <input
            type="password"
            id="pass"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          {errors.pass && <p className="text-red-500 text-sm mt-1">{errors.pass}</p>}
        </div>

        {/* Confirm Password */}
        <div className="mb-6">
          <label htmlFor="confirm_password" className="block text-gray-700 font-medium mb-1">Confirm Password</label>
          <input
            type="password"
            id="confirm_password"
            value={confirm_password}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          {errors.confirm_password && <p className="text-red-500 text-sm mt-1">{errors.confirm_password}</p>}
        </div>

        {/* Lỗi server */}
        {errors.message && <p className="text-red-500 text-center mb-3">{errors.message}</p>}

        {/* Success */}
        {success && <p className="text-green-500 text-center mb-3">{success}</p>}

        {/* Submit button */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-2 rounded text-white font-semibold transition-colors ${
            loading ? "bg-blue-300" : "bg-blue-500 hover:bg-blue-600"
          }`}
        >
          {loading ? "Đang xử lý..." : "Đăng ký"}
        </button>
      </form>
    </div>
  );
}