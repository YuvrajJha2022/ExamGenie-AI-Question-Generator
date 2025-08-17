// import React, { useState } from "react";
// import { register as apiRegister } from "../services/authService";
// import { useAuth } from "../context/AuthContext";
// import { useNavigate, Link } from "react-router-dom";

// export default function Register() {
//   const { login } = useAuth();
//   const nav = useNavigate();
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [err, setErr] = useState("");
//   const [loading, setLoading] = useState(false);

//   const submit = async (e) => {
//     e.preventDefault();
//     setErr(""); setLoading(true);
//     try {
//       const { data } = await apiRegister({ name, email, password });
//       if (!data?.ok) throw new Error(data?.message || "Registration failed");
//       login(data.user, data.token);
//       nav("/dashboard");
//     } catch (error) {
//       setErr(error.response?.data?.message || error.message || "Registration failed");
//     } finally { setLoading(false); }
//   };

//   return (
//     <div className="max-w-md mx-auto mt-12 bg-white p-6 rounded shadow">
//       <h2 className="text-xl font-semibold mb-4">Register</h2>
//       {err && <div className="text-sm text-rose-600 mb-3">{err}</div>}
//       <form onSubmit={submit} className="space-y-3">
//         <input value={name} onChange={(e)=>setName(e.target.value)} placeholder="Name" className="w-full border p-2 rounded" required />
//         <input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Email" className="w-full border p-2 rounded" type="email" required />
//         <input value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Password" className="w-full border p-2 rounded" type="password" required />
//         <button disabled={loading} className="w-full bg-indigo-600 text-white p-2 rounded">{loading ? "Please wait..." : "Register"}</button>
//       </form>
//       <p className="text-sm mt-3">Already registered? <Link to="/login" className="text-indigo-600">Login</Link></p>
//     </div>
//   );
// }




import React, { useState } from "react";
import { register as apiRegister } from "../services/authService";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Register() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    setLoading(true);
    try {
      const { data } = await apiRegister({ name, email, password });
      if (!data?.ok) throw new Error(data?.message || "Registration failed");
      login(data.user, data.token);
      nav("/dashboard");
    } catch (error) {
      setErr(
        error.response?.data?.message ||
          error.message ||
          "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black text-gray-100 px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-gray-900/70 backdrop-blur-lg shadow-2xl rounded-3xl p-10 w-full max-w-md border border-gray-700"
      >
        <h2 className="text-3xl font-bold mb-6 text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          ✨ Create Your Account
        </h2>

        {err && (
          <div className="text-sm text-rose-400 bg-rose-900/40 border border-rose-700 px-4 py-2 rounded-lg mb-4">
            {err}
          </div>
        )}

        <form onSubmit={submit} className="space-y-4">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full Name"
            className="w-full px-4 py-3 rounded-xl bg-gray-800/70 border border-gray-700 text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email Address"
            type="email"
            className="w-full px-4 py-3 rounded-xl bg-gray-800/70 border border-gray-700 text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            type="password"
            className="w-full px-4 py-3 rounded-xl bg-gray-800/70 border border-gray-700 text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
            required
          />
          <motion.button
            whileTap={{ scale: 0.97 }}
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:opacity-90 transition px-6 py-3 rounded-xl shadow-lg font-medium"
          >
            {loading ? "Please wait..." : " Register"}
          </motion.button>
        </form>

        <p className="text-sm text-gray-400 mt-6 text-center">
          Already registered?{" "}
          <Link
            to="/login"
            className="text-blue-400 hover:underline hover:text-blue-300"
          >
             Login
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
