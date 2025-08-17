// import React, { useState } from "react";
// import { login as apiLogin } from "../services/authService";
// import { useAuth } from "../context/AuthContext";
// import { useNavigate, useLocation, Link } from "react-router-dom";

// export default function Login() {
//   const { login } = useAuth();
//   const nav = useNavigate();
//   const loc = useLocation();
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [err, setErr] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setErr("");
//     setLoading(true);
//     try {
//       const { data } = await apiLogin({ email, password });
//       if (!data?.ok) throw new Error(data?.message || "Login failed");
//       // backend returns { ok:true, user, token }
//       login(data.user, data.token);
//       nav(loc.state?.from?.pathname || "/dashboard");
//     } catch (error) {
//       setErr(error.response?.data?.message || error.message || "Login failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="max-w-md mx-auto mt-12 bg-white p-6 rounded shadow">
//       <h2 className="text-xl font-semibold mb-4">Login</h2>
//       {err && <div className="text-sm text-rose-600 mb-3">{err}</div>}
//       <form onSubmit={handleSubmit} className="space-y-3">
//         <input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Email" className="w-full border p-2 rounded" type="email" required />
//         <input value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Password" className="w-full border p-2 rounded" type="password" required />
//         <button disabled={loading} className="w-full bg-indigo-600 text-white p-2 rounded">{loading ? "Please wait..." : "Login"}</button>
//       </form>
//       <p className="text-sm mt-3">Don't have an account? <Link to="/register" className="text-indigo-600">Register</Link></p>
//     </div>
//   );
// }



import React, { useState } from "react";
import { login as apiLogin } from "../services/authService";
import { useAuth } from "../context/AuthContext";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    setLoading(true);
    try {
      const { data } = await apiLogin({ email, password });
      if (!data?.ok) throw new Error(data?.message || "Login failed");
      login(data.user, data.token);
      nav(loc.state?.from?.pathname || "/dashboard");
    } catch (error) {
      setErr(error.response?.data?.message || error.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-900 via-gray-800 to-black text-gray-100">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex-grow px-6 py-16 flex items-center justify-center"
      >
        <div className="bg-gray-900/70 shadow-2xl rounded-3xl p-10 max-w-md w-full backdrop-blur-lg border border-gray-800">
          <h2 className="text-3xl font-extrabold mb-6 text-center bg-gradient-to-r from-blue-400 via-purple-400 to-pink-500 bg-clip-text text-transparent">
             Login
          </h2>

          {err && (
            <div className="text-sm text-rose-400 mb-4 text-center font-medium">
              {err}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="w-full px-4 py-3 rounded-xl bg-gray-800/80 border border-gray-700 text-gray-100 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
              type="email"
              required
            />
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full px-4 py-3 rounded-xl bg-gray-800/80 border border-gray-700 text-gray-100 placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:outline-none transition"
              type="password"
              required
            />
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 rounded-xl shadow-lg hover:opacity-90 transition disabled:opacity-60"
            >
              {loading ? "Please wait..." : "Login"}
            </motion.button>
          </form>

          <p className="text-sm mt-6 text-center text-gray-400">
            Don’t have an account?{" "}
            <Link
              to="/register"
              className="text-blue-400 hover:underline hover:text-blue-300 transition"
            >
              Register
            </Link>
          </p>
        </div>
      </motion.div>

      {/* Footer */}
      <footer className="bg-gray-950 text-gray-400 text-center py-6 text-sm border-t border-gray-800">
        © {new Date().getFullYear()} ExamGenie. Built with ❤️ for educators.
      </footer>
    </div>
  );
}
