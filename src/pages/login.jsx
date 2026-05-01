import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [name, setName] = useState("");
  const [role, setRole] = useState("citizen");

  const { login } = useAuth();

  const handleLogin = () => {
    login({ name, role });
  };

  return (
    <div className="flex flex-col items-center mt-20 gap-4">
      <h2 className="text-xl font-bold">Login</h2>

      <input
        placeholder="Enter Name"
        onChange={(e) => setName(e.target.value)}
        className="border p-2"
      />

      <select onChange={(e) => setRole(e.target.value)} className="border p-2">
        <option value="citizen">Citizen</option>
        <option value="admin">Admin</option>
        <option value="worker">Worker</option>
      </select>

      <button
        onClick={handleLogin}
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        Login
      </button>
    </div>
  );
}