import { useState } from "react";

export default function AdminLogin({ onLogin }) {
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (password === "somood123") {
      localStorage.setItem("admin", "true");
      onLogin();
    } else {
      alert("كلمة المرور غير صحيحة");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-sm">
        <h2 className="text-xl font-bold mb-4 text-center">تسجيل دخول الأدمن</h2>

        <input
          type="password"
          placeholder="أدخل كلمة المرور"
          className="w-full border p-2 rounded-lg mb-4"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          دخول
        </button>
      </div>
    </div>
  );
}
