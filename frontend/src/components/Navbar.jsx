// import React from "react";
// import { Link, NavLink, useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";

// const active = ({ isActive }) => (isActive ? "bg-indigo-600 text-white px-3 py-1 rounded" : "text-slate-700 px-3 py-1 rounded hover:bg-slate-100");

// export default function Navbar() {
//   const { user, logout } = useAuth();
//   const nav = useNavigate();

//   return (
//     <header className="bg-white border-b">
//       <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
//         <div className="flex items-center gap-4">
//           <Link to="/" className="text-indigo-600 font-bold text-lg">ExamGenie</Link>
//           <nav className="hidden md:flex gap-2">
//             <NavLink to="/" className={active}>Home</NavLink>
//             {user && <NavLink to="/dashboard" className={active}>Dashboard</NavLink>}
//           </nav>
//         </div>

//         <div className="flex items-center gap-3">
//           {!user ? (
//             <>
//               <Link to="/login" className="text-indigo-600">Login</Link>
//               <Link to="/register" className="bg-indigo-600 text-white px-3 py-1 rounded">Register</Link>
//             </>
//           ) : (
//             <>
//               <span className="text-sm text-slate-600 hidden sm:block">Hi, {user.name}</span>
//               <button onClick={() => { logout(); nav("/login"); }} className="bg-rose-500 text-white px-3 py-1 rounded">Logout</button>
//             </>
//           )}
//         </div>
//       </div>
//     </header>
//   );
// }



// import React from "react";
// import { Link, NavLink, useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";

// const active = ({ isActive }) =>
//   isActive
//     ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-xl shadow-lg"
//     : "text-gray-300 px-4 py-2 rounded-xl hover:bg-gray-800/60 transition";

// export default function Navbar() {
//   const { user, logout } = useAuth();
//   const nav = useNavigate();

//   return (
//     <header className="bg-gray-950/90 border-b border-gray-800 backdrop-blur-md sticky top-0 z-50">
//       <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
//         {/* Logo + Nav */}
//         <div className="flex items-center gap-6">
//           <Link
//             to="/"
//             className="text-2xl font-extrabold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-500 bg-clip-text text-transparent"
//           >
//             ExamGenie
//           </Link>

//           {/* Desktop Nav */}
//           <nav className="hidden md:flex gap-3">
//             <NavLink to="/" className={active}>
//               Home
//             </NavLink>
//             {user && (
//               <NavLink to="/dashboard" className={active}>
//                 Dashboard
//               </NavLink>
//             )}
//           </nav>
//         </div>

//         {/* Auth Buttons */}
//         <div className="flex items-center gap-4">
//           {!user ? (
//             <>
//               <Link
//                 to="/login"
//                 className="text-gray-300 hover:text-white transition text-sm md:text-base"
//               >
//                 🔑 Login
//               </Link>
//               <Link
//                 to="/register"
//                 className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-5 py-2 rounded-xl shadow-md hover:opacity-90 transition text-sm md:text-base"
//               >
//                 🚀 Register
//               </Link>
//             </>
//           ) : (
//             <>
//               <span className="text-sm text-gray-400 hidden sm:block">
//                 Hi, {user.name}
//               </span>
//               <button
//                 onClick={() => {
//                   logout();
//                   nav("/login");
//                 }}
//                 className="bg-gradient-to-r from-rose-500 to-pink-600 text-white px-5 py-2 rounded-xl shadow-md hover:opacity-90 transition text-sm md:text-base"
//               >
//                 🔒 Logout
//               </button>
//             </>
//           )}
//         </div>
//       </div>
//     </header>
//   );
// }




import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FiMenu, FiX } from "react-icons/fi";

const active = ({ isActive }) =>
  isActive
    ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-xl shadow-lg"
    : "text-gray-300 px-4 py-2 rounded-xl hover:bg-gray-800/60 transition";

export default function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-gray-950/90 border-b border-gray-800 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-extrabold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-500 bg-clip-text text-transparent"
        >
          ExamGenie
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-3">
          <NavLink to="/" className={active}>
            Home
          </NavLink>
          {user && (
            <NavLink to="/dashboard" className={active}>
              Dashboard
            </NavLink>
          )}
        </nav>

        {/* Auth Buttons (Desktop) */}
        <div className="hidden md:flex items-center gap-4">
          {!user ? (
            <>
              <Link
                to="/login"
                className="text-gray-300 hover:text-white transition text-sm md:text-base"
              >
                 Login
              </Link>
              <Link
                to="/register"
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-5 py-2 rounded-xl shadow-md hover:opacity-90 transition text-sm md:text-base"
              >
                 Register
              </Link>
            </>
          ) : (
            <>
              <span className="text-sm text-gray-400 hidden sm:block">
                Hi, {user.name}
              </span>
              <button
                onClick={() => {
                  logout();
                  nav("/login");
                }}
                className="bg-gradient-to-r from-rose-500 to-pink-600 text-white px-5 py-2 rounded-xl shadow-md hover:opacity-90 transition text-sm md:text-base"
              >
                 Logout
              </button>
            </>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-gray-300 hover:text-white transition text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="md:hidden bg-gray-950/95 backdrop-blur-md border-t border-gray-800 px-6 py-6 space-y-4 animate-slideDown">
          <nav className="flex flex-col gap-4">
            <NavLink to="/" className={active} onClick={() => setMenuOpen(false)}>
              Home
            </NavLink>
            {user && (
              <NavLink
                to="/dashboard"
                className={active}
                onClick={() => setMenuOpen(false)}
              >
                Dashboard
              </NavLink>
            )}
          </nav>

          <div className="flex flex-col gap-3">
            {!user ? (
              <>
                <Link
                  to="/login"
                  className="text-gray-300 hover:text-white transition"
                  onClick={() => setMenuOpen(false)}
                >
                   Login
                </Link>
                <Link
                  to="/register"
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-5 py-2 rounded-xl shadow-md hover:opacity-90 transition"
                  onClick={() => setMenuOpen(false)}
                >
                   Register
                </Link>
              </>
            ) : (
              <button
                onClick={() => {
                  logout();
                  nav("/login");
                  setMenuOpen(false);
                }}
                className="bg-gradient-to-r from-rose-500 to-pink-600 text-white px-5 py-2 rounded-xl shadow-md hover:opacity-90 transition"
              >
                 Logout
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
