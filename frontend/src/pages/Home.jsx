// import React from "react";
// import { Link } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";

// export default function Home() {
//   const { user } = useAuth();
//   return (
//     <div className="grid md:grid-cols-2 gap-6 items-center">
//       <div>
//         <h1 className="text-3xl font-bold">ExamGenie — AI Question Paper Generator</h1>
//         <p className="mt-3 text-slate-600">Add topics, generate questions with AI, edit and export as PDF or email directly.</p>
//         <div className="mt-5 flex gap-3">
//           {!user ? (
//             <>
//               <Link to="/register" className="px-4 py-2 bg-indigo-600 text-white rounded">Get Started</Link>
//               <Link to="/login" className="px-4 py-2 border rounded">Login</Link>
//             </>
//           ) : (
//             <Link to="/dashboard" className="px-4 py-2 bg-indigo-600 text-white rounded">Go to Dashboard</Link>
//           )}
//         </div>
//       </div>
//       <div className="bg-white p-6 rounded border">
//         <ul className="space-y-2 text-sm text-slate-700">
//           <li>📚 Add Topics</li>
//           <li>✍️ Manual Entry</li>
//           <li>💡 AI Generate</li>
//           <li>⚙️ Configure Paper</li>
//           <li>📤 Export & Email</li>
//           <li>🔍 Review & Edit</li>
//         </ul>
//       </div>
//     </div>
//   );
// }




// import React from "react";
// import { Link } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// import { motion } from "framer-motion";

// export default function Home() {
//   const { user } = useAuth();

//   const features = [
//     "📚 Add Topics",
//     "✍️ Manual Entry",
//     "💡 AI Generate",
//     "⚙️ Configure Paper",
//     "📤 Export & Email",
//     "🔍 Review & Edit",
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-500 px-4 py-12 flex items-center justify-center">
//       <motion.div
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//         className="bg-white dark:bg-gray-900 shadow-2xl rounded-3xl p-10 max-w-6xl w-full"
//       >
//         <div className="grid md:grid-cols-2 gap-10 items-center">
//           {/* Left Section */}
//           <div className="text-left">
//             <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-purple-600 to-pink-500 mb-4">
//               🧠 ExamGenie — AI Question Paper Generator
//             </h1>
//             <p className="text-gray-700 dark:text-gray-300 text-lg">
//               Add topics, generate questions with AI, edit and export as PDF or
//               email directly — all from one dashboard.
//             </p>

//             <div className="flex flex-wrap gap-4 mt-6">
//               {!user ? (
//                 <>
//                   <Link
//                     to="/register"
//                     className="bg-blue-600 text-white hover:bg-blue-700 transition px-6 py-3 rounded-xl shadow text-sm md:text-base"
//                   >
//                     🚀 Get Started
//                   </Link>
//                   <Link
//                     to="/login"
//                     className="border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition px-6 py-3 rounded-xl shadow text-sm md:text-base"
//                   >
//                     🔑 Login
//                   </Link>
//                 </>
//               ) : (
//                 <Link
//                   to="/dashboard"
//                   className="bg-blue-600 text-white hover:bg-blue-700 transition px-6 py-3 rounded-xl shadow text-sm md:text-base"
//                 >
//                   📊 Go to Dashboard
//                 </Link>
//               )}
//             </div>
//           </div>

//           {/* Right Section - Features */}
//           <motion.div
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ duration: 0.6 }}
//             className="grid grid-cols-1 sm:grid-cols-2 gap-4"
//           >
//             {features.map((item, i) => (
//               <motion.div
//                 key={i}
//                 whileHover={{ scale: 1.05 }}
//                 className="transform transition-transform duration-300 bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-md text-left border border-gray-100 dark:border-gray-700"
//               >
//                 <p className="text-gray-700 dark:text-gray-300 text-sm font-medium">
//                   {item}
//                 </p>
//               </motion.div>
//             ))}
//           </motion.div>
//         </div>
//       </motion.div>
//     </div>
//   );
// }




// import React from "react";
// import { Link } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// import { motion } from "framer-motion";

// export default function Home() {
//   const { user } = useAuth();

//   const features = [
//     { title: "📚 Add Topics", desc: "Create custom topics for your question bank." },
//     { title: "✍️ Manual Entry", desc: "Add your own MCQs and subjective questions." },
//     { title: "💡 AI Generate", desc: "Auto-generate questions using AI." },
//     { title: "⚙️ Configure Paper", desc: "Select topics and adjust paper settings." },
//     { title: "📤 Export & Email", desc: "Export as PDF and send directly to email." },
//     { title: "🔍 Review & Edit", desc: "Edit generated questions before finalizing." },
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-500 px-4 py-12 flex flex-col items-center justify-center">
//       <motion.div
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//         className="bg-white dark:bg-gray-900 shadow-2xl rounded-3xl p-10 max-w-7xl w-full"
//       >
//         {/* Hero Section */}
//         <div className="flex flex-col md:flex-row items-center justify-between gap-8">
//           <div className="md:w-1/2 text-left">
//             <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-purple-600 to-pink-500 mb-4">
//               🧠 ExamGenie — AI Question Paper Generator
//             </h1>
//             <p className="text-gray-700 dark:text-gray-300 text-lg md:text-xl">
//               Add topics, generate questions with AI, edit and export as PDF or email directly — all from one dashboard.
//             </p>
//             <div className="flex flex-wrap gap-4 mt-6">
//               {!user ? (
//                 <>
//                   <Link
//                     to="/register"
//                     className="bg-blue-600 text-white hover:bg-blue-700 transition px-6 py-3 rounded-xl shadow text-sm md:text-base"
//                   >
//                     🚀 Get Started
//                   </Link>
//                   <Link
//                     to="/login"
//                     className="border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition px-6 py-3 rounded-xl shadow text-sm md:text-base"
//                   >
//                     🔑 Login
//                   </Link>
//                 </>
//               ) : (
//                 <Link
//                   to="/dashboard"
//                   className="bg-blue-600 text-white hover:bg-blue-700 transition px-6 py-3 rounded-xl shadow text-sm md:text-base"
//                 >
//                   📊 Go to Dashboard
//                 </Link>
//               )}
//             </div>
//           </div>

//           {/* Features Grid */}
//           <motion.div
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ duration: 0.6 }}
//             className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:w-1/2"
//           >
//             {features.map((feature, i) => (
//               <motion.div
//                 key={i}
//                 whileHover={{ scale: 1.05 }}
//                 className="transform transition-transform duration-300 bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md text-left border border-gray-100 dark:border-gray-700"
//               >
//                 <h3 className="text-lg font-semibold text-blue-700 dark:text-blue-400">
//                   {feature.title}
//                 </h3>
//                 <p className="text-gray-600 dark:text-gray-300 text-sm">{feature.desc}</p>
//               </motion.div>
//             ))}
//           </motion.div>
//         </div>

//         {/* 3-Step Guide */}
//         <div className="mt-20 max-w-6xl w-full">
//           <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
//             📘 How It Works
//           </h2>
//           <div className="grid md:grid-cols-3 gap-6 text-left">
//             <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-xl shadow-sm p-4">
//               <h4 className="font-semibold text-blue-700 dark:text-blue-400 mb-2">Step 1: Add Topics or Questions</h4>
//               <p className="text-sm text-gray-700 dark:text-gray-300">
//                 Manually add your questions or select topics for AI generation.
//               </p>
//             </div>
//             <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-xl shadow-sm p-4">
//               <h4 className="font-semibold text-green-700 dark:text-green-400 mb-2">Step 2: Generate with AI</h4>
//               <p className="text-sm text-gray-700 dark:text-gray-300">
//                 Use AI to generate MCQs and subjective questions in seconds.
//               </p>
//             </div>
//             <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-xl shadow-sm p-4">
//               <h4 className="font-semibold text-purple-700 dark:text-purple-400 mb-2">Step 3: Export & Send</h4>
//               <p className="text-sm text-gray-700 dark:text-gray-300">
//                 Export to PDF or send it to your email with a single click.
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* Testimonials */}
//         <div className="mt-16 max-w-6xl w-full">
//           <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
//             💬 What Teachers Say
//           </h2>
//           <div className="grid md:grid-cols-3 gap-6">
//             <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 shadow-sm p-4 rounded-xl">
//               <p className="text-gray-600 dark:text-gray-300 italic">
//                 “It saved me hours of manual work. The PDF is clean and ready to print!”
//               </p>
//               <p className="text-right mt-2 font-semibold text-blue-700 dark:text-blue-400">
//                 — Mrs. Rina, Science Dept.
//               </p>
//             </div>
//             <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 shadow-sm p-4 rounded-xl">
//               <p className="text-gray-600 dark:text-gray-300 italic">
//                 “AI generation is smart and aligned perfectly with my class topics.”
//               </p>
//               <p className="text-right mt-2 font-semibold text-green-700 dark:text-green-400">
//                 — Mr. Kumar, Math Faculty
//               </p>
//             </div>
//             <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 shadow-sm p-4 rounded-xl">
//               <p className="text-gray-600 dark:text-gray-300 italic">
//                 “Best part? One click and it emails the paper. Game changer.”
//               </p>
//               <p className="text-right mt-2 font-semibold text-purple-700 dark:text-purple-400">
//                 — Mrs. Desai, Social Studies
//               </p>
//             </div>
//           </div>
//         </div>
//       </motion.div>

//       {/* Footer */}
//       <footer className="mt-12 text-center text-sm text-gray-600 dark:text-gray-400 w-full">
//         <div className="pt-8 border-t border-gray-200 dark:border-gray-700">
//           <p>© {new Date().getFullYear()} ExamGenie. Crafted with ❤️ for educators.</p>
//           <div className="flex justify-center mt-2 space-x-4">
//             <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400">
//               Privacy
//             </a>
//             <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400">
//               Terms
//             </a>
//             <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400">
//               Contact
//             </a>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// }




// import React from "react";
// import { Link } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// import { motion } from "framer-motion";
// import heroImage from "../assets/hero-illustration.png"; // ✅ make sure this path is correct

// export default function Home() {
//   const { user } = useAuth();

//   const features = [
//     { title: "📚 Add Topics", desc: "Create custom topics for your question bank." },
//     { title: "✍️ Manual Entry", desc: "Add your own MCQs and subjective questions." },
//     { title: "💡 AI Generate", desc: "Auto-generate questions using AI." },
//     { title: "⚙️ Configure Paper", desc: "Select topics and adjust paper settings." },
//     { title: "📤 Export & Email", desc: "Export as PDF and send directly to email." },
//     { title: "🔍 Review & Edit", desc: "Edit generated questions before finalizing." },
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-500 px-4 py-12 flex flex-col items-center justify-center">
//       <motion.div
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//         className="bg-white dark:bg-gray-900 shadow-2xl rounded-3xl p-10 max-w-7xl w-full"
//       >
//         {/* Hero Section */}
//         <div className="flex flex-col md:flex-row items-center justify-between gap-8">
//           {/* Left Text */}
//           <div className="md:w-1/2 text-left">
//             <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-purple-600 to-pink-500 mb-4">
//               🧠 ExamGenie — AI Question Paper Generator
//             </h1>
//             <p className="text-gray-700 dark:text-gray-300 text-lg md:text-xl">
//               Add topics, generate questions with AI, edit and export as PDF or email directly — all from one dashboard.
//             </p>
//             <div className="flex flex-wrap gap-4 mt-6">
//               {!user ? (
//                 <>
//                   <Link
//                     to="/register"
//                     className="bg-blue-600 text-white hover:bg-blue-700 transition px-6 py-3 rounded-xl shadow text-sm md:text-base"
//                   >
//                     🚀 Get Started
//                   </Link>
//                   <Link
//                     to="/login"
//                     className="border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition px-6 py-3 rounded-xl shadow text-sm md:text-base"
//                   >
//                     🔑 Login
//                   </Link>
//                 </>
//               ) : (
//                 <Link
//                   to="/dashboard"
//                   className="bg-blue-600 text-white hover:bg-blue-700 transition px-6 py-3 rounded-xl shadow text-sm md:text-base"
//                 >
//                   📊 Go to Dashboard
//                 </Link>
//               )}
//             </div>
//           </div>

//           {/* Right Image */}
//           <div className="md:w-1/2 flex justify-center">
//             <img
//               src={heroImage}
//               alt="ExamGenie Illustration"
//               className="w-full max-h-80 object-contain drop-shadow-lg"
//             />
//           </div>
//         </div>

//         {/* Features Grid */}
//         <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//           {features.map((feature, i) => (
//             <motion.div
//               key={i}
//               whileHover={{ scale: 1.05 }}
//               className="transform transition-transform duration-300 bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md text-left border border-gray-100 dark:border-gray-700"
//             >
//               <h3 className="text-lg font-semibold text-blue-700 dark:text-blue-400">
//                 {feature.title}
//               </h3>
//               <p className="text-gray-600 dark:text-gray-300 text-sm">{feature.desc}</p>
//             </motion.div>
//           ))}
//         </div>

//         {/* 3-Step Guide */}
//         <div className="mt-20 max-w-6xl w-full">
//           <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
//             📘 How It Works
//           </h2>
//           <div className="grid md:grid-cols-3 gap-6 text-left">
//             <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-xl shadow-sm p-4">
//               <h4 className="font-semibold text-blue-700 dark:text-blue-400 mb-2">Step 1: Add Topics or Questions</h4>
//               <p className="text-sm text-gray-700 dark:text-gray-300">
//                 Manually add your questions or select topics for AI generation.
//               </p>
//             </div>
//             <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-xl shadow-sm p-4">
//               <h4 className="font-semibold text-green-700 dark:text-green-400 mb-2">Step 2: Generate with AI</h4>
//               <p className="text-sm text-gray-700 dark:text-gray-300">
//                 Use AI to generate MCQs and subjective questions in seconds.
//               </p>
//             </div>
//             <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-xl shadow-sm p-4">
//               <h4 className="font-semibold text-purple-700 dark:text-purple-400 mb-2">Step 3: Export & Send</h4>
//               <p className="text-sm text-gray-700 dark:text-gray-300">
//                 Export to PDF or send it to your email with a single click.
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* Testimonials */}
//         <div className="mt-16 max-w-6xl w-full">
//           <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
//             💬 What Teachers Say
//           </h2>
//           <div className="grid md:grid-cols-3 gap-6">
//             <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 shadow-sm p-4 rounded-xl">
//               <p className="text-gray-600 dark:text-gray-300 italic">
//                 “It saved me hours of manual work. The PDF is clean and ready to print!”
//               </p>
//               <p className="text-right mt-2 font-semibold text-blue-700 dark:text-blue-400">
//                 — Mrs. Rina, Science Dept.
//               </p>
//             </div>
//             <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 shadow-sm p-4 rounded-xl">
//               <p className="text-gray-600 dark:text-gray-300 italic">
//                 “AI generation is smart and aligned perfectly with my class topics.”
//               </p>
//               <p className="text-right mt-2 font-semibold text-green-700 dark:text-green-400">
//                 — Mr. Kumar, Math Faculty
//               </p>
//             </div>
//             <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 shadow-sm p-4 rounded-xl">
//               <p className="text-gray-600 dark:text-gray-300 italic">
//                 “Best part? One click and it emails the paper. Game changer.”
//               </p>
//               <p className="text-right mt-2 font-semibold text-purple-700 dark:text-purple-400">
//                 — Mrs. Desai, Social Studies
//               </p>
//             </div>
//           </div>
//         </div>
//       </motion.div>

//       {/* Footer */}
//       <footer className="mt-12 text-center text-sm text-gray-600 dark:text-gray-400 w-full">
//         <div className="pt-8 border-t border-gray-200 dark:border-gray-700">
//           <p>© {new Date().getFullYear()} ExamGenie. Crafted with ❤️ for educators.</p>
//           <div className="flex justify-center mt-2 space-x-4">
//             <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400">Privacy</a>
//             <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400">Terms</a>
//             <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400">Contact</a>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// }




// import React from "react";
// import { Link } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// import { motion } from "framer-motion";
// import heroImage from "../assets/hero-illustration.png"; // ✅ make sure the path is correct

// export default function Home() {
//   const { user } = useAuth();

//   const features = [
//     { title: "📚 Add Topics", desc: "Create custom topics for your question bank." },
//     { title: "✍️ Manual Entry", desc: "Add your own MCQs and subjective questions." },
//     { title: "💡 AI Generate", desc: "Auto-generate questions using AI." },
//     { title: "⚙️ Configure Paper", desc: "Select topics and adjust paper settings." },
//     { title: "📤 Export & Email", desc: "Export as PDF and send directly to email." },
//     { title: "🔍 Review & Edit", desc: "Edit generated questions before finalizing." },
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-500 px-4 py-12 flex flex-col items-center justify-center">
//       <motion.div
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//         className="bg-white dark:bg-gray-900 shadow-2xl rounded-3xl p-10 max-w-7xl w-full"
//       >
//         {/* Hero Section */}
//         <div className="flex flex-col md:flex-row items-center justify-between gap-8">
//           {/* Left Text */}
//           <div className="md:w-1/2 text-left">
//             <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-purple-600 to-pink-500 mb-4">
//               🧠 ExamGenie — AI Question Paper Generator
//             </h1>
//             <p className="text-gray-700 dark:text-gray-300 text-lg md:text-xl">
//               Add topics, generate questions with AI, edit and export as PDF or email directly — all from one dashboard.
//             </p>
//             <div className="flex flex-wrap gap-4 mt-6">
//               {!user ? (
//                 <>
//                   <Link
//                     to="/register"
//                     className="bg-blue-600 text-white hover:bg-blue-700 transition px-6 py-3 rounded-xl shadow text-sm md:text-base"
//                   >
//                     🚀 Get Started
//                   </Link>
//                   <Link
//                     to="/login"
//                     className="border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition px-6 py-3 rounded-xl shadow text-sm md:text-base"
//                   >
//                     🔑 Login
//                   </Link>
//                 </>
//               ) : (
//                 <Link
//                   to="/dashboard"
//                   className="bg-blue-600 text-white hover:bg-blue-700 transition px-6 py-3 rounded-xl shadow text-sm md:text-base"
//                 >
//                   📊 Go to Dashboard
//                 </Link>
//               )}
//             </div>
//           </div>

//           {/* Right Image with animation */}
//           <div className="md:w-1/2 flex justify-center">
//             <motion.img
//               src={heroImage}
//               alt="ExamGenie Illustration"
//               className="w-full max-h-80 object-contain drop-shadow-lg"
//               animate={{ y: [0, -10, 0] }}
//               transition={{
//                 duration: 4,
//                 repeat: Infinity,
//                 repeatType: "loop",
//                 ease: "easeInOut",
//               }}
//             />
//           </div>
//         </div>

//         {/* Features Grid */}
//         <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//           {features.map((feature, i) => (
//             <motion.div
//               key={i}
//               whileHover={{ scale: 1.05 }}
//               className="transform transition-transform duration-300 bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md text-left border border-gray-100 dark:border-gray-700"
//             >
//               <h3 className="text-lg font-semibold text-blue-700 dark:text-blue-400">
//                 {feature.title}
//               </h3>
//               <p className="text-gray-600 dark:text-gray-300 text-sm">{feature.desc}</p>
//             </motion.div>
//           ))}
//         </div>

//         {/* 3-Step Guide */}
//         <div className="mt-20 max-w-6xl w-full">
//           <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
//             📘 How It Works
//           </h2>
//           <div className="grid md:grid-cols-3 gap-6 text-left">
//             <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-xl shadow-sm p-4">
//               <h4 className="font-semibold text-blue-700 dark:text-blue-400 mb-2">
//                 Step 1: Add Topics or Questions
//               </h4>
//               <p className="text-sm text-gray-700 dark:text-gray-300">
//                 Manually add your questions or select topics for AI generation.
//               </p>
//             </div>
//             <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-xl shadow-sm p-4">
//               <h4 className="font-semibold text-green-700 dark:text-green-400 mb-2">
//                 Step 2: Generate with AI
//               </h4>
//               <p className="text-sm text-gray-700 dark:text-gray-300">
//                 Use AI to generate MCQs and subjective questions in seconds.
//               </p>
//             </div>
//             <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-xl shadow-sm p-4">
//               <h4 className="font-semibold text-purple-700 dark:text-purple-400 mb-2">
//                 Step 3: Export & Send
//               </h4>
//               <p className="text-sm text-gray-700 dark:text-gray-300">
//                 Export to PDF or send it to your email with a single click.
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* Testimonials */}
//         <div className="mt-16 max-w-6xl w-full">
//           <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
//             💬 What Teachers Say
//           </h2>
//           <div className="grid md:grid-cols-3 gap-6">
//             <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 shadow-sm p-4 rounded-xl">
//               <p className="text-gray-600 dark:text-gray-300 italic">
//                 “It saved me hours of manual work. The PDF is clean and ready to print!”
//               </p>
//               <p className="text-right mt-2 font-semibold text-blue-700 dark:text-blue-400">
//                 — Mrs. Rina, Science Dept.
//               </p>
//             </div>
//             <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 shadow-sm p-4 rounded-xl">
//               <p className="text-gray-600 dark:text-gray-300 italic">
//                 “AI generation is smart and aligned perfectly with my class topics.”
//               </p>
//               <p className="text-right mt-2 font-semibold text-green-700 dark:text-green-400">
//                 — Mr. Kumar, Math Faculty
//               </p>
//             </div>
//             <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 shadow-sm p-4 rounded-xl">
//               <p className="text-gray-600 dark:text-gray-300 italic">
//                 “Best part? One click and it emails the paper. Game changer.”
//               </p>
//               <p className="text-right mt-2 font-semibold text-purple-700 dark:text-purple-400">
//                 — Mrs. Desai, Social Studies
//               </p>
//             </div>
//           </div>
//         </div>
//       </motion.div>

//       {/* Footer */}
//       <footer className="mt-12 text-center text-sm text-gray-600 dark:text-gray-400 w-full">
//         <div className="pt-8 border-t border-gray-200 dark:border-gray-700">
//           <p>© {new Date().getFullYear()} ExamGenie. Crafted with ❤️ for educators.</p>
//           <div className="flex justify-center mt-2 space-x-4">
//             <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400">
//               Privacy
//             </a>
//             <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400">
//               Terms
//             </a>
//             <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400">
//               Contact
//             </a>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// }



// import React from "react";
// import { Link } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// import { motion } from "framer-motion";
// import heroImage from "../assets/hero-illustration.png";

// export default function Home() {
//   const { user } = useAuth();

//   const features = [
//     "📚 Add Topics",
//     "✍️ Manual Entry",
//     "💡 AI Generate",
//     "⚙️ Configure Paper",
//     "📤 Export & Email",
//     "🔍 Review & Edit",
//   ];

//   const steps = [
//     { step: "1️⃣ Add Topics", desc: "Choose subjects and topics easily." },
//     { step: "2️⃣ Generate", desc: "AI suggests questions instantly." },
//     { step: "3️⃣ Export", desc: "Download or email exam-ready papers." },
//   ];

//   const testimonials = [
//     { name: "Dr. A. Sharma", text: "This tool saved hours of manual paper setting!" },
//     { name: "Prof. K. Patel", text: "Simple, accurate, and professional layouts." },
//     { name: "Ms. R. Iyer", text: "Perfect for quick test generation and edits." },
//   ];

//   // Variants for staggered animation
//   const containerVariants = {
//     hidden: { opacity: 0 },
//     show: {
//       opacity: 1,
//       transition: { staggerChildren: 0.2 },
//     },
//   };

//   const cardVariants = {
//     hidden: { opacity: 0, y: 30 },
//     show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-500 px-4 py-12 flex items-center justify-center">
//       <motion.div
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//         className="bg-white dark:bg-gray-900 shadow-2xl rounded-3xl p-10 max-w-6xl w-full"
//       >
//         {/* Hero Section */}
//         <div className="grid md:grid-cols-2 gap-10 items-center">
//           {/* Left Section */}
//           <div className="text-left">
//             <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-purple-600 to-pink-500 mb-4">
//               🧠 ExamGenie — AI Question Paper Generator
//             </h1>
//             <p className="text-gray-700 dark:text-gray-300 text-lg">
//               Add topics, generate questions with AI, edit and export as PDF or
//               email directly — all from one dashboard.
//             </p>

//             <div className="flex flex-wrap gap-4 mt-6">
//               {!user ? (
//                 <>
//                   <Link
//                     to="/register"
//                     className="bg-blue-600 text-white hover:bg-blue-700 transition px-6 py-3 rounded-xl shadow text-sm md:text-base"
//                   >
//                     🚀 Get Started
//                   </Link>
//                   <Link
//                     to="/login"
//                     className="border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition px-6 py-3 rounded-xl shadow text-sm md:text-base"
//                   >
//                     🔑 Login
//                   </Link>
//                 </>
//               ) : (
//                 <Link
//                   to="/dashboard"
//                   className="bg-blue-600 text-white hover:bg-blue-700 transition px-6 py-3 rounded-xl shadow text-sm md:text-base"
//                 >
//                   📊 Go to Dashboard
//                 </Link>
//               )}
//             </div>
//           </div>

//           {/* Right Section - Hero Image with Float Animation */}
//           <motion.div
//             animate={{ y: [0, -15, 0] }}
//             transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
//             className="flex justify-center"
//           >
//             <img
//               src={heroImage}
//               alt="AI Question Generator"
//               className="w-72 md:w-96 drop-shadow-lg"
//             />
//           </motion.div>
//         </div>

//         {/* Features Section */}
//         <motion.div
//           className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-12"
//           variants={containerVariants}
//           initial="hidden"
//           animate="show"
//         >
//           {features.map((item, i) => (
//             <motion.div
//               key={i}
//               variants={cardVariants}
//               whileHover={{ scale: 1.05 }}
//               className="transform transition-transform duration-300 bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md text-left border border-gray-100 dark:border-gray-700"
//             >
//               <p className="text-gray-700 dark:text-gray-300 text-base font-medium">
//                 {item}
//               </p>
//             </motion.div>
//           ))}
//         </motion.div>

//         {/* 3-Step Guide Section */}
//         <motion.div
//           className="mt-16 text-center"
//           variants={containerVariants}
//           initial="hidden"
//           animate="show"
//         >
//           <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-8">
//             🚀 Get Started in 3 Simple Steps
//           </h2>
//           <div className="grid md:grid-cols-3 gap-6">
//             {steps.map((s, i) => (
//               <motion.div
//                 key={i}
//                 variants={cardVariants}
//                 whileHover={{ scale: 1.05 }}
//                 className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700"
//               >
//                 <h3 className="text-lg font-semibold text-blue-600 mb-2">
//                   {s.step}
//                 </h3>
//                 <p className="text-gray-600 dark:text-gray-300">{s.desc}</p>
//               </motion.div>
//             ))}
//           </div>
//         </motion.div>

//         {/* Testimonials Section */}
//         <motion.div
//           className="mt-16 text-center"
//           variants={containerVariants}
//           initial="hidden"
//           animate="show"
//         >
//           <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-8">
//             💬 What Educators Say
//           </h2>
//           <div className="grid md:grid-cols-3 gap-6">
//             {testimonials.map((t, i) => (
//               <motion.div
//                 key={i}
//                 variants={cardVariants}
//                 whileHover={{ scale: 1.05 }}
//                 className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700"
//               >
//                 <p className="text-gray-600 dark:text-gray-300 italic">
//                   “{t.text}”
//                 </p>
//                 <p className="mt-3 font-semibold text-gray-800 dark:text-gray-200">
//                   — {t.name}
//                 </p>
//               </motion.div>
//             ))}
//           </div>
//         </motion.div>
//       </motion.div>
//     </div>
//   );
// }




// import React from "react";
// import { Link } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// import { motion } from "framer-motion";
// import heroImage from "../assets/hero-illustration.png";

// export default function Home() {
//   const { user } = useAuth();

//   const features = [
//     "📚 Add Topics",
//     "✍️ Manual Entry",
//     "💡 AI Generate",
//     "⚙️ Configure Paper",
//     "📤 Export & Email",
//     "🔍 Review & Edit",
//   ];

//   const steps = [
//     { step: "1️⃣ Add Topics", desc: "Choose subjects and topics easily." },
//     { step: "2️⃣ Generate", desc: "AI suggests questions instantly." },
//     { step: "3️⃣ Export", desc: "Download or email exam-ready papers." },
//   ];

//   const testimonials = [
//     { name: "Dr. A. Sharma", text: "This tool saved hours of manual paper setting!" },
//     { name: "Prof. K. Patel", text: "Simple, accurate, and professional layouts." },
//     { name: "Ms. R. Iyer", text: "Perfect for quick test generation and edits." },
//   ];

//   // Variants for staggered animation
//   const containerVariants = {
//     hidden: { opacity: 0 },
//     show: {
//       opacity: 1,
//       transition: { staggerChildren: 0.2 },
//     },
//   };

//   const cardVariants = {
//     hidden: { opacity: 0, y: 30 },
//     show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-500 px-4 py-12 flex items-center justify-center">
//       <motion.div
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//         className="bg-white dark:bg-gray-900 shadow-2xl rounded-3xl p-10 max-w-6xl w-full"
//       >
//         {/* Hero Section */}
//         <div className="grid md:grid-cols-2 gap-10 items-center">
//           {/* Left Section */}
//           <div className="text-left">
//             <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-purple-600 to-pink-500 mb-4">
//               🧠 ExamGenie — AI Question Paper Generator
//             </h1>
//             <p className="text-gray-700 dark:text-gray-300 text-lg">
//               Add topics, generate questions with AI, edit and export as PDF or
//               email directly — all from one dashboard.
//             </p>

//             <div className="flex flex-wrap gap-4 mt-6">
//               {!user ? (
//                 <>
//                   <Link
//                     to="/register"
//                     className="bg-blue-600 text-white hover:bg-blue-700 transition px-6 py-3 rounded-xl shadow text-sm md:text-base"
//                   >
//                     🚀 Get Started
//                   </Link>
//                   <Link
//                     to="/login"
//                     className="border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition px-6 py-3 rounded-xl shadow text-sm md:text-base"
//                   >
//                     🔑 Login
//                   </Link>
//                 </>
//               ) : (
//                 <Link
//                   to="/dashboard"
//                   className="bg-blue-600 text-white hover:bg-blue-700 transition px-6 py-3 rounded-xl shadow text-sm md:text-base"
//                 >
//                   📊 Go to Dashboard
//                 </Link>
//               )}
//             </div>
//           </div>

//           {/* Right Section - Hero Image with Float Animation */}
//           <motion.div
//             animate={{ y: [0, -15, 0] }}
//             transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
//             className="flex justify-center"
//           >
//             <img
//               src={heroImage}
//               alt="AI Question Generator"
//               className="w-72 md:w-96 drop-shadow-lg"
//             />
//           </motion.div>
//         </div>

//         {/* Features Section */}
//         <motion.div
//           className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-12"
//           variants={containerVariants}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true, amount: 0.2 }}
//         >
//           {features.map((item, i) => (
//             <motion.div
//               key={i}
//               variants={cardVariants}
//               whileHover={{ scale: 1.05 }}
//               className="transform transition-transform duration-300 bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md text-left border border-gray-100 dark:border-gray-700"
//             >
//               <p className="text-gray-700 dark:text-gray-300 text-base font-medium">
//                 {item}
//               </p>
//             </motion.div>
//           ))}
//         </motion.div>

//         {/* 3-Step Guide Section */}
//         <motion.div
//           className="mt-16 text-center"
//           variants={containerVariants}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true, amount: 0.2 }}
//         >
//           <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-8">
//             🚀 Get Started in 3 Simple Steps
//           </h2>
//           <div className="grid md:grid-cols-3 gap-6">
//             {steps.map((s, i) => (
//               <motion.div
//                 key={i}
//                 variants={cardVariants}
//                 whileHover={{ scale: 1.05 }}
//                 className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700"
//               >
//                 <h3 className="text-lg font-semibold text-blue-600 mb-2">
//                   {s.step}
//                 </h3>
//                 <p className="text-gray-600 dark:text-gray-300">{s.desc}</p>
//               </motion.div>
//             ))}
//           </div>
//         </motion.div>

//         {/* Testimonials Section */}
//         <motion.div
//           className="mt-16 text-center"
//           variants={containerVariants}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true, amount: 0.2 }}
//         >
//           <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-8">
//             💬 What Educators Say
//           </h2>
//           <div className="grid md:grid-cols-3 gap-6">
//             {testimonials.map((t, i) => (
//               <motion.div
//                 key={i}
//                 variants={cardVariants}
//                 whileHover={{ scale: 1.05 }}
//                 className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700"
//               >
//                 <p className="text-gray-600 dark:text-gray-300 italic">
//                   “{t.text}”
//                 </p>
//                 <p className="mt-3 font-semibold text-gray-800 dark:text-gray-200">
//                   — {t.name}
//                 </p>
//               </motion.div>
//             ))}
//           </div>
//         </motion.div>
//       </motion.div>
//     </div>
//   );
// }




// import React from "react";
// import { Link } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// import { motion } from "framer-motion";
// import heroImage from "../assets/hero-illustration.png";

// export default function Home() {
//   const { user } = useAuth();

//   const features = [
//     "📚 Add Topics",
//     "✍️ Manual Entry",
//     "💡 AI Generate",
//     "⚙️ Configure Paper",
//     "📤 Export & Email",
//     "🔍 Review & Edit",
//   ];

//   const steps = [
//     { step: "1️⃣ Add Topics", desc: "Choose subjects and topics easily." },
//     { step: "2️⃣ Generate", desc: "AI suggests questions instantly." },
//     { step: "3️⃣ Export", desc: "Download or email exam-ready papers." },
//   ];

//   const testimonials = [
//     { name: "Dr. A. Sharma", text: "This tool saved hours of manual paper setting!" },
//     { name: "Prof. K. Patel", text: "Simple, accurate, and professional layouts." },
//     { name: "Ms. R. Iyer", text: "Perfect for quick test generation and edits." },
//   ];

//   // Variants for staggered animation
//   const containerVariants = {
//     hidden: { opacity: 0 },
//     show: {
//       opacity: 1,
//       transition: { staggerChildren: 0.2 },
//     },
//   };

//   const cardVariants = {
//     hidden: { opacity: 0, y: 30 },
//     show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
//   };

//   // Hero text staggered intro
//   const heroTextContainer = {
//     hidden: { opacity: 0 },
//     show: {
//       opacity: 1,
//       transition: { staggerChildren: 0.3 },
//     },
//   };

//   const heroTextItem = {
//     hidden: { opacity: 0, y: 20 },
//     show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-500 px-4 py-12 flex items-center justify-center">
//       <motion.div
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//         className="bg-white dark:bg-gray-900 shadow-2xl rounded-3xl p-10 max-w-6xl w-full"
//       >
//         {/* Hero Section */}
//         <div className="grid md:grid-cols-2 gap-10 items-center">
//           {/* Left Section with stagger intro */}
//           <motion.div
//             className="text-left"
//             variants={heroTextContainer}
//             initial="hidden"
//             animate="show"
//           >
//             <motion.h1
//               variants={heroTextItem}
//               className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-purple-600 to-pink-500 mb-4"
//             >
//               🧠 ExamGenie — AI Question Paper Generator
//             </motion.h1>

//             <motion.p
//               variants={heroTextItem}
//               className="text-gray-700 dark:text-gray-300 text-lg"
//             >
//               Add topics, generate questions with AI, edit and export as PDF or
//               email directly — all from one dashboard.
//             </motion.p>

//             <motion.div
//               variants={heroTextItem}
//               className="flex flex-wrap gap-4 mt-6"
//             >
//               {!user ? (
//                 <>
//                   <Link
//                     to="/register"
//                     className="bg-blue-600 text-white hover:bg-blue-700 transition px-6 py-3 rounded-xl shadow text-sm md:text-base"
//                   >
//                     🚀 Get Started
//                   </Link>
//                   <Link
//                     to="/login"
//                     className="border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition px-6 py-3 rounded-xl shadow text-sm md:text-base"
//                   >
//                     🔑 Login
//                   </Link>
//                 </>
//               ) : (
//                 <Link
//                   to="/dashboard"
//                   className="bg-blue-600 text-white hover:bg-blue-700 transition px-6 py-3 rounded-xl shadow text-sm md:text-base"
//                 >
//                   📊 Go to Dashboard
//                 </Link>
//               )}
//             </motion.div>
//           </motion.div>

//           {/* Right Section - Hero Image with Float Animation */}
//           <motion.div
//             animate={{ y: [0, -15, 0] }}
//             transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
//             className="flex justify-center"
//           >
//             <img
//               src={heroImage}
//               alt="AI Question Generator"
//               className="w-72 md:w-96 drop-shadow-lg"
//             />
//           </motion.div>
//         </div>

//         {/* Features Section */}
//         <motion.div
//           className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-12"
//           variants={containerVariants}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true, amount: 0.2 }}
//         >
//           {features.map((item, i) => (
//             <motion.div
//               key={i}
//               variants={cardVariants}
//               whileHover={{ scale: 1.05 }}
//               className="transform transition-transform duration-300 bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md text-left border border-gray-100 dark:border-gray-700"
//             >
//               <p className="text-gray-700 dark:text-gray-300 text-base font-medium">
//                 {item}
//               </p>
//             </motion.div>
//           ))}
//         </motion.div>

//         {/* 3-Step Guide Section */}
//         <motion.div
//           className="mt-16 text-center"
//           variants={containerVariants}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true, amount: 0.2 }}
//         >
//           <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-8">
//             🚀 Get Started in 3 Simple Steps
//           </h2>
//           <div className="grid md:grid-cols-3 gap-6">
//             {steps.map((s, i) => (
//               <motion.div
//                 key={i}
//                 variants={cardVariants}
//                 whileHover={{ scale: 1.05 }}
//                 className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700"
//               >
//                 <h3 className="text-lg font-semibold text-blue-600 mb-2">
//                   {s.step}
//                 </h3>
//                 <p className="text-gray-600 dark:text-gray-300">{s.desc}</p>
//               </motion.div>
//             ))}
//           </div>
//         </motion.div>

//         {/* Testimonials Section */}
//         <motion.div
//           className="mt-16 text-center"
//           variants={containerVariants}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true, amount: 0.2 }}
//         >
//           <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-8">
//             💬 What Educators Say
//           </h2>
//           <div className="grid md:grid-cols-3 gap-6">
//             {testimonials.map((t, i) => (
//               <motion.div
//                 key={i}
//                 variants={cardVariants}
//                 whileHover={{ scale: 1.05 }}
//                 className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700"
//               >
//                 <p className="text-gray-600 dark:text-gray-300 italic">
//                   “{t.text}”
//                 </p>
//                 <p className="mt-3 font-semibold text-gray-800 dark:text-gray-200">
//                   — {t.name}
//                 </p>
//               </motion.div>
//             ))}
//           </div>
//         </motion.div>
//       </motion.div>
//     </div>
//   );
// }




// import React from "react";
// import { Link } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// import { motion } from "framer-motion";
// import heroImage from "../assets/hero-illustration.png";

// export default function Home() {
//   const { user } = useAuth();

//   const features = [
//     "📚 Add Topics",
//     "✍️ Manual Entry",
//     "💡 AI Generate",
//     "⚙️ Configure Paper",
//     "📤 Export & Email",
//     "🔍 Review & Edit",
//   ];

//   const steps = [
//     { step: "1️⃣ Add Topics", desc: "Choose subjects and topics easily." },
//     { step: "2️⃣ Generate", desc: "AI suggests questions instantly." },
//     { step: "3️⃣ Export", desc: "Download or email exam-ready papers." },
//   ];

//   const testimonials = [
//     { name: "Dr. A. Sharma", text: "This tool saved hours of manual paper setting!" },
//     { name: "Prof. K. Patel", text: "Simple, accurate, and professional layouts." },
//     { name: "Ms. R. Iyer", text: "Perfect for quick test generation and edits." },
//   ];

//   // Variants for staggered animation
//   const containerVariants = {
//     hidden: { opacity: 0 },
//     show: {
//       opacity: 1,
//       transition: { staggerChildren: 0.2 },
//     },
//   };

//   const cardVariants = {
//     hidden: { opacity: 0, y: 30 },
//     show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
//   };

//   // Hero text staggered intro
//   const heroTextContainer = {
//     hidden: { opacity: 0 },
//     show: {
//       opacity: 1,
//       transition: { staggerChildren: 0.3 },
//     },
//   };

//   const heroTextItem = {
//     hidden: { opacity: 0, y: 20 },
//     show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-500 px-4 py-12 flex items-center justify-center">
//       <motion.div
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//         className="bg-white dark:bg-gray-900 shadow-2xl rounded-3xl p-10 max-w-6xl w-full"
//       >
//         {/* Hero Section */}
//         <div className="grid md:grid-cols-2 gap-10 items-center">
//           {/* Left Section with stagger intro */}
//           <motion.div
//             className="text-left"
//             variants={heroTextContainer}
//             initial="hidden"
//             animate="show"
//           >
//             <motion.h1
//               variants={heroTextItem}
//               className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-purple-600 to-pink-500 mb-4"
//             >
//               🧠 ExamGenie — AI Question Paper Generator
//             </motion.h1>

//             <motion.p
//               variants={heroTextItem}
//               className="text-gray-700 dark:text-gray-300 text-lg"
//             >
//               Add topics, generate questions with AI, edit and export as PDF or
//               email directly — all from one dashboard.
//             </motion.p>

//             <motion.div
//               variants={heroTextItem}
//               className="flex flex-wrap gap-4 mt-6"
//             >
//               {!user ? (
//                 <>
//                   <Link
//                     to="/register"
//                     className="bg-blue-600 text-white hover:bg-blue-700 transition px-6 py-3 rounded-xl shadow text-sm md:text-base"
//                   >
//                     🚀 Get Started
//                   </Link>
//                   <Link
//                     to="/login"
//                     className="border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition px-6 py-3 rounded-xl shadow text-sm md:text-base"
//                   >
//                     🔑 Login
//                   </Link>
//                 </>
//               ) : (
//                 <Link
//                   to="/dashboard"
//                   className="bg-blue-600 text-white hover:bg-blue-700 transition px-6 py-3 rounded-xl shadow text-sm md:text-base"
//                 >
//                   📊 Go to Dashboard
//                 </Link>
//               )}
//             </motion.div>
//           </motion.div>

//           {/* Right Section - Hero Image with Delayed Float Animation */}
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, delay: 1.2 }} // wait until text intro mostly finishes
//             className="flex justify-center"
//           >
//             <motion.img
//               src={heroImage}
//               alt="AI Question Generator"
//               className="w-72 md:w-96 drop-shadow-lg"
//               animate={{ y: [0, -15, 0] }}
//               transition={{
//                 duration: 4,
//                 repeat: Infinity,
//                 ease: "easeInOut",
//                 delay: 1.5, // slight delay before float loop begins
//               }}
//             />
//           </motion.div>
//         </div>

//         {/* Features Section */}
//         <motion.div
//           className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-12"
//           variants={containerVariants}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true, amount: 0.2 }}
//         >
//           {features.map((item, i) => (
//             <motion.div
//               key={i}
//               variants={cardVariants}
//               whileHover={{ scale: 1.05 }}
//               className="transform transition-transform duration-300 bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md text-left border border-gray-100 dark:border-gray-700"
//             >
//               <p className="text-gray-700 dark:text-gray-300 text-base font-medium">
//                 {item}
//               </p>
//             </motion.div>
//           ))}
//         </motion.div>

//         {/* 3-Step Guide Section */}
//         <motion.div
//           className="mt-16 text-center"
//           variants={containerVariants}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true, amount: 0.2 }}
//         >
//           <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-8">
//             🚀 Get Started in 3 Simple Steps
//           </h2>
//           <div className="grid md:grid-cols-3 gap-6">
//             {steps.map((s, i) => (
//               <motion.div
//                 key={i}
//                 variants={cardVariants}
//                 whileHover={{ scale: 1.05 }}
//                 className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700"
//               >
//                 <h3 className="text-lg font-semibold text-blue-600 mb-2">
//                   {s.step}
//                 </h3>
//                 <p className="text-gray-600 dark:text-gray-300">{s.desc}</p>
//               </motion.div>
//             ))}
//           </div>
//         </motion.div>

//         {/* Testimonials Section */}
//         <motion.div
//           className="mt-16 text-center"
//           variants={containerVariants}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true, amount: 0.2 }}
//         >
//           <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-8">
//             💬 What Educators Say
//           </h2>
//           <div className="grid md:grid-cols-3 gap-6">
//             {testimonials.map((t, i) => (
//               <motion.div
//                 key={i}
//                 variants={cardVariants}
//                 whileHover={{ scale: 1.05 }}
//                 className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700"
//               >
//                 <p className="text-gray-600 dark:text-gray-300 italic">
//                   “{t.text}”
//                 </p>
//                 <p className="mt-3 font-semibold text-gray-800 dark:text-gray-200">
//                   — {t.name}
//                 </p>
//               </motion.div>
//             ))}
//           </div>
//         </motion.div>

//         {/* Footer */}
//         <footer className="mt-12 text-center text-sm text-gray-600 dark:text-gray-400 w-full">
//           <div className="pt-8 border-t border-gray-200 dark:border-gray-700">
//             <p>
//               © {new Date().getFullYear()} ExamGenie. Crafted with ❤️ for educators.
//             </p>
//             <div className="flex justify-center mt-2 space-x-4">
//               <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400">
//                 Privacy
//               </a>
//               <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400">
//                 Terms
//               </a>
//               <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400">
//                 Contact
//               </a>
//             </div>
//           </div>
//         </footer>

//       </motion.div>
//     </div>
//   );
// }







// import React from "react";
// import { Link } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// import { motion } from "framer-motion";
// import heroImage from "../assets/hero-illustration.png";

// export default function Home() {
//   const { user } = useAuth();

//   const features = [
//     "📚 Add Topics",
//     "✍️ Manual Entry",
//     "💡 AI Generate",
//     "⚙️ Configure Paper",
//     "📤 Export & Email",
//     "🔍 Review & Edit",
//   ];

//   const steps = [
//     { step: "1️⃣ Add Topics", desc: "Choose subjects and topics easily." },
//     { step: "2️⃣ Generate", desc: "AI suggests questions instantly." },
//     { step: "3️⃣ Export", desc: "Download or email exam-ready papers." },
//   ];

//   const testimonials = [
//     { name: "Dr. A. Sharma", text: "This tool saved hours of manual paper setting!" },
//     { name: "Prof. K. Patel", text: "Simple, accurate, and professional layouts." },
//     { name: "Ms. R. Iyer", text: "Perfect for quick test generation and edits." },
//   ];

//   // Variants for staggered animation
//   const containerVariants = {
//     hidden: { opacity: 0 },
//     show: {
//       opacity: 1,
//       transition: { staggerChildren: 0.2 },
//     },
//   };

//   const cardVariants = {
//     hidden: { opacity: 0, y: 30 },
//     show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
//   };

//   // Hero text staggered intro
//   const heroTextContainer = {
//     hidden: { opacity: 0 },
//     show: {
//       opacity: 1,
//       transition: { staggerChildren: 0.3 },
//     },
//   };

//   const heroTextItem = {
//     hidden: { opacity: 0, y: 20 },
//     show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-500 px-4 py-12 flex items-center justify-center">
//       <motion.div
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//         className="bg-white dark:bg-gray-900 shadow-2xl rounded-3xl p-10 max-w-6xl w-full"
//       >
//         {/* Hero Section */}
//         <div className="grid md:grid-cols-2 gap-10 items-center">
//           {/* Left Section with stagger intro */}
//           <motion.div
//             className="text-left"
//             variants={heroTextContainer}
//             initial="hidden"
//             animate="show"
//           >
//             <motion.h1
//               variants={heroTextItem}
//               className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-purple-600 to-pink-500 mb-4"
//             >
//               🧠 ExamGenie — AI Question Paper Generator
//             </motion.h1>

//             <motion.p
//               variants={heroTextItem}
//               className="text-gray-700 dark:text-gray-300 text-lg"
//             >
//               Add topics, generate questions with AI, edit and export as PDF or
//               email directly — all from one dashboard.
//             </motion.p>

//             <motion.div
//               variants={heroTextItem}
//               className="flex flex-wrap gap-4 mt-6"
//             >
//               {!user ? (
//                 <>
//                   <Link
//                     to="/register"
//                     className="bg-blue-600 text-white hover:bg-blue-700 transition px-6 py-3 rounded-xl shadow text-sm md:text-base"
//                   >
//                     🚀 Get Started
//                   </Link>
//                   <Link
//                     to="/login"
//                     className="border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition px-6 py-3 rounded-xl shadow text-sm md:text-base"
//                   >
//                     🔑 Login
//                   </Link>
//                 </>
//               ) : (
//                 <Link
//                   to="/dashboard"
//                   className="bg-blue-600 text-white hover:bg-blue-700 transition px-6 py-3 rounded-xl shadow text-sm md:text-base"
//                 >
//                   📊 Go to Dashboard
//                 </Link>
//               )}
//             </motion.div>
//           </motion.div>

//           {/* Right Section - Hero Image with Delayed Float Animation */}
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, delay: 1.2 }}
//             className="flex justify-center"
//           >
//             <motion.img
//               src={heroImage}
//               alt="AI Question Generator"
//               className="w-72 md:w-96 drop-shadow-lg"
//               animate={{ y: [0, -15, 0] }}
//               transition={{
//                 duration: 4,
//                 repeat: Infinity,
//                 ease: "easeInOut",
//                 delay: 1.5,
//               }}
//             />
//           </motion.div>
//         </div>

//         {/* Features Section */}
//         <motion.div
//           className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-12"
//           variants={containerVariants}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true, amount: 0.2 }}
//         >
//           {features.map((item, i) => (
//             <motion.div
//               key={i}
//               variants={cardVariants}
//               whileHover={{ scale: 1.05 }}
//               className="transform transition-transform duration-300 bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md text-left border border-gray-100 dark:border-gray-700"
//             >
//               <p className="text-gray-700 dark:text-gray-300 text-base font-medium">
//                 {item}
//               </p>
//             </motion.div>
//           ))}
//         </motion.div>

//         {/* 3-Step Guide Section */}
//         <motion.div
//           className="mt-16 text-center"
//           variants={containerVariants}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true, amount: 0.2 }}
//         >
//           <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-8">
//             🚀 Get Started in 3 Simple Steps
//           </h2>
//           <div className="grid md:grid-cols-3 gap-6">
//             {steps.map((s, i) => (
//               <motion.div
//                 key={i}
//                 variants={cardVariants}
//                 whileHover={{ scale: 1.05 }}
//                 className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700"
//               >
//                 <h3 className="text-lg font-semibold text-blue-600 mb-2">
//                   {s.step}
//                 </h3>
//                 <p className="text-gray-600 dark:text-gray-300">{s.desc}</p>
//               </motion.div>
//             ))}
//           </div>
//         </motion.div>

//         {/* Testimonials Section */}
//         <motion.div
//           className="mt-16 text-center"
//           variants={containerVariants}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true, amount: 0.2 }}
//         >
//           <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-8">
//             💬 What Educators Say
//           </h2>
//           <div className="grid md:grid-cols-3 gap-6">
//             {testimonials.map((t, i) => (
//               <motion.div
//                 key={i}
//                 variants={cardVariants}
//                 whileHover={{ scale: 1.05 }}
//                 className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700"
//               >
//                 <p className="text-gray-600 dark:text-gray-300 italic">
//                   “{t.text}”
//                 </p>
//                 <p className="mt-3 font-semibold text-gray-800 dark:text-gray-200">
//                   — {t.name}
//                 </p>
//               </motion.div>
//             ))}
//           </div>
//         </motion.div>

//         {/* Footer Section */}
//         <motion.footer
//           className="mt-20 border-t border-gray-200 dark:border-gray-700 pt-8 text-center"
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.8 }}
//         >
//           <p className="text-gray-600 dark:text-gray-400 mb-4">
//             © {new Date().getFullYear()} ExamGenie. All rights reserved.
//           </p>
//           <div className="flex justify-center gap-6">
//             <Link
//               to="/privacy"
//               className="text-sm text-blue-600 hover:underline"
//             >
//               Privacy Policy
//             </Link>
//             <Link
//               to="/terms"
//               className="text-sm text-blue-600 hover:underline"
//             >
//               Terms of Service
//             </Link>
//             <a
//               href="mailto:support@examgenie.com"
//               className="text-sm text-blue-600 hover:underline"
//             >
//               Contact
//             </a>
//           </div>
//         </motion.footer>
//       </motion.div>
//     </div>
//   );
// }




// import React from "react";
// import { Link } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// import { motion } from "framer-motion";
// import heroImage from "../assets/hero-illustration.png";

// export default function Home() {
//   const { user } = useAuth();

//   const features = [
//     "📚 Add Topics",
//     "✍️ Manual Entry",
//     "💡 AI Generate",
//     "⚙️ Configure Paper",
//     "📤 Export & Email",
//     "🔍 Review & Edit",
//   ];

//   const steps = [
//     { title: "Step 1", desc: "Add your subjects and topics easily." },
//     { title: "Step 2", desc: "Generate or enter questions manually." },
//     { title: "Step 3", desc: "Export PDF in formal exam style." },
//   ];

//   const testimonials = [
//     { name: "Prof. Sharma", text: "This tool saved me hours of paper setting!" },
//     { name: "Ms. Patel", text: "Very smooth and professional output." },
//     { name: "Dr. Khan", text: "Loved the AI integration for question variety." },
//   ];

//   // Variants for stagger animations
//   const containerVariants = {
//     hidden: { opacity: 0 },
//     show: {
//       opacity: 1,
//       transition: { staggerChildren: 0.2 },
//     },
//   };

//   const cardVariants = {
//     hidden: { opacity: 0, y: 30 },
//     show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-500 px-4 py-12 flex flex-col items-center justify-center">
//       <motion.div
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//         className="bg-white dark:bg-gray-900 shadow-2xl rounded-3xl p-10 max-w-6xl w-full"
//       >
//         {/* Hero Section */}
//         <div className="grid md:grid-cols-2 gap-10 items-center">
//           {/* Left */}
//           <div className="text-left">
//             <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-purple-600 to-pink-500 mb-4">
//               🧠 ExamGenie — AI Question Paper Generator
//             </h1>
//             <p className="text-gray-700 dark:text-gray-300 text-lg">
//               Add topics, generate questions with AI, edit and export as PDF or
//               email directly — all from one dashboard.
//             </p>

//             <div className="flex flex-wrap gap-4 mt-6">
//               {!user ? (
//                 <>
//                   <Link
//                     to="/register"
//                     className="bg-blue-600 text-white hover:bg-blue-700 transition px-6 py-3 rounded-xl shadow text-sm md:text-base"
//                   >
//                     🚀 Get Started
//                   </Link>
//                   <Link
//                     to="/login"
//                     className="border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition px-6 py-3 rounded-xl shadow text-sm md:text-base"
//                   >
//                     🔑 Login
//                   </Link>
//                 </>
//               ) : (
//                 <Link
//                   to="/dashboard"
//                   className="bg-blue-600 text-white hover:bg-blue-700 transition px-6 py-3 rounded-xl shadow text-sm md:text-base"
//                 >
//                   📊 Go to Dashboard
//                 </Link>
//               )}
//             </div>
//           </div>

//           {/* Right - Hero Image Animation */}
//           <motion.div
//             animate={{ y: [0, -15, 0] }}
//             transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
//             className="flex justify-center"
//           >
//             <img
//               src={heroImage}
//               alt="AI Question Generator"
//               className="w-72 md:w-96 drop-shadow-lg"
//             />
//           </motion.div>
//         </div>

//         {/* Features Section */}
//         <motion.div
//           className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-12"
//           variants={containerVariants}
//           initial="hidden"
//           animate="show"
//         >
//           {features.map((item, i) => (
//             <motion.div
//               key={i}
//               variants={cardVariants}
//               whileHover={{ scale: 1.05 }}
//               className="transform transition-transform duration-300 bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md text-left border border-gray-100 dark:border-gray-700"
//             >
//               <p className="text-gray-700 dark:text-gray-300 text-base font-medium">
//                 {item}
//               </p>
//             </motion.div>
//           ))}
//         </motion.div>

//         {/* 3-Step Guide Section */}
//         <motion.div
//           className="mt-16"
//           variants={containerVariants}
//           initial="hidden"
//           animate="show"
//         >
//           <h2 className="text-2xl font-bold text-center text-gray-800 dark:text-gray-200 mb-8">
//             🚀 How It Works
//           </h2>
//           <div className="grid md:grid-cols-3 gap-8">
//             {steps.map((step, i) => (
//               <motion.div
//                 key={i}
//                 variants={cardVariants}
//                 className="bg-blue-50 dark:bg-gray-800 p-6 rounded-2xl shadow-md"
//               >
//                 <h3 className="text-xl font-semibold text-blue-700 dark:text-blue-400 mb-2">
//                   {step.title}
//                 </h3>
//                 <p className="text-gray-600 dark:text-gray-300">{step.desc}</p>
//               </motion.div>
//             ))}
//           </div>
//         </motion.div>

//         {/* Testimonials Section */}
//         <motion.div
//           className="mt-20"
//           variants={containerVariants}
//           initial="hidden"
//           animate="show"
//         >
//           <h2 className="text-2xl font-bold text-center text-gray-800 dark:text-gray-200 mb-8">
//             🌟 What Teachers Say
//           </h2>
//           <div className="grid md:grid-cols-3 gap-8">
//             {testimonials.map((t, i) => (
//               <motion.div
//                 key={i}
//                 variants={cardVariants}
//                 whileHover={{ scale: 1.03 }}
//                 className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700"
//               >
//                 <p className="text-gray-600 dark:text-gray-300 italic mb-4">
//                   "{t.text}"
//                 </p>
//                 <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-200">
//                   – {t.name}
//                 </h4>
//               </motion.div>
//             ))}
//           </div>
//         </motion.div>

//         {/* Footer Section (Scrollable) */}
//         <footer className="mt-20 pt-8 border-t border-gray-200 dark:border-gray-700 text-center">
//           <p className="text-gray-600 dark:text-gray-400">
//             © {new Date().getFullYear()} ExamGenie. All rights reserved.
//           </p>
//           <div className="flex justify-center gap-6 mt-4 text-sm">
//             <a href="#" className="text-blue-600 hover:underline">
//               Privacy Policy
//             </a>
//             <a href="#" className="text-blue-600 hover:underline">
//               Terms
//             </a>
//             <a href="#" className="text-blue-600 hover:underline">
//               Contact
//             </a>
//           </div>
//         </footer>
//       </motion.div>
//     </div>
//   );
// }




// import React from "react";
// import { Link } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// import { motion } from "framer-motion";
// import heroImage from "../assets/hero-illustration.png";

// export default function Home() {
//   const { user } = useAuth();

//   const features = [
//     "📚 Add Topics",
//     "✍️ Manual Entry",
//     "💡 AI Generate",
//     "⚙️ Configure Paper",
//     "📤 Export & Email",
//     "🔍 Review & Edit",
//   ];

//   const steps = [
//     { title: "Step 1", text: "Add your topics or chapters easily." },
//     { title: "Step 2", text: "Generate or enter questions manually." },
//     { title: "Step 3", text: "Export a polished PDF instantly." },
//   ];

//   const testimonials = [
//     {
//       name: "Dr. Mehta",
//       role: "Professor",
//       feedback:
//         "This tool saved me hours of effort in preparing question papers.",
//     },
//     {
//       name: "Anita",
//       role: "Teacher",
//       feedback: "Clean interface and very easy to use. Highly recommended!",
//     },
//     {
//       name: "Ravi",
//       role: "Lecturer",
//       feedback: "AI-generated questions are surprisingly good and useful.",
//     },
//   ];

//   // Variants for staggered animation
//   const containerVariants = {
//     hidden: { opacity: 0 },
//     show: {
//       opacity: 1,
//       transition: { staggerChildren: 0.2 },
//     },
//   };

//   const cardVariants = {
//     hidden: { opacity: 0, y: 30 },
//     show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-500 px-4 py-12 flex flex-col items-center">
//       <motion.div
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//         className="bg-white dark:bg-gray-900 shadow-2xl rounded-3xl p-10 max-w-6xl w-full"
//       >
//         {/* Hero Section */}
//         <div className="grid md:grid-cols-2 gap-10 items-center">
//           <div className="text-left">
//             <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-purple-600 to-pink-500 mb-4">
//               🧠 ExamGenie — AI Question Paper Generator
//             </h1>
//             <p className="text-gray-700 dark:text-gray-300 text-lg">
//               Add topics, generate questions with AI, edit and export as PDF or
//               email directly — all from one dashboard.
//             </p>

//             <div className="flex flex-wrap gap-4 mt-6">
//               {!user ? (
//                 <>
//                   <Link
//                     to="/register"
//                     className="bg-blue-600 text-white hover:bg-blue-700 transition px-6 py-3 rounded-xl shadow text-sm md:text-base"
//                   >
//                     🚀 Get Started
//                   </Link>
//                   <Link
//                     to="/login"
//                     className="border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition px-6 py-3 rounded-xl shadow text-sm md:text-base"
//                   >
//                     🔑 Login
//                   </Link>
//                 </>
//               ) : (
//                 <Link
//                   to="/dashboard"
//                   className="bg-blue-600 text-white hover:bg-blue-700 transition px-6 py-3 rounded-xl shadow text-sm md:text-base"
//                 >
//                   📊 Go to Dashboard
//                 </Link>
//               )}
//             </div>
//           </div>

//           <motion.div
//             animate={{ y: [0, -15, 0] }}
//             transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
//             className="flex justify-center"
//           >
//             <img
//               src={heroImage}
//               alt="AI Question Generator"
//               className="w-72 md:w-96 drop-shadow-lg"
//             />
//           </motion.div>
//         </div>

//         {/* Features Section */}
//         <motion.div
//           className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-12"
//           variants={containerVariants}
//           initial="hidden"
//           animate="show"
//         >
//           {features.map((item, i) => (
//             <motion.div
//               key={i}
//               variants={cardVariants}
//               whileHover={{ scale: 1.05 }}
//               className="transform transition-transform duration-300 bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md text-left border border-gray-100 dark:border-gray-700"
//             >
//               <p className="text-gray-700 dark:text-gray-300 text-base font-medium">
//                 {item}
//               </p>
//             </motion.div>
//           ))}
//         </motion.div>

//         {/* 3-Step Guide Section */}
//         <motion.div
//           className="mt-16"
//           variants={containerVariants}
//           initial="hidden"
//           animate="show"
//         >
//           <h2 className="text-2xl font-bold text-center text-gray-800 dark:text-gray-200 mb-8">
//             📌 How It Works
//           </h2>
//           <div className="grid md:grid-cols-3 gap-8">
//             {steps.map((step, i) => (
//               <motion.div
//                 key={i}
//                 variants={cardVariants}
//                 className="bg-gradient-to-br from-purple-100 to-blue-50 dark:from-gray-800 dark:to-gray-700 p-6 rounded-2xl shadow-md text-center"
//               >
//                 <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-gray-200">
//                   {step.title}
//                 </h3>
//                 <p className="text-gray-600 dark:text-gray-300">{step.text}</p>
//               </motion.div>
//             ))}
//           </div>
//         </motion.div>

//         {/* Testimonials Section */}
//         <motion.div
//           className="mt-20"
//           variants={containerVariants}
//           initial="hidden"
//           animate="show"
//         >
//           <h2 className="text-2xl font-bold text-center text-gray-800 dark:text-gray-200 mb-8">
//             🌟 What Teachers Say
//           </h2>
//           <div className="grid md:grid-cols-3 gap-8">
//             {testimonials.map((t, i) => (
//               <motion.div
//                 key={i}
//                 variants={cardVariants}
//                 whileHover={{ scale: 1.03 }}
//                 className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700"
//               >
//                 <p className="text-gray-600 dark:text-gray-300 italic mb-4">
//                   "{t.feedback}"
//                 </p>
//                 <h4 className="font-semibold text-gray-800 dark:text-gray-200">
//                   {t.name}
//                 </h4>
//                 <span className="text-sm text-gray-500 dark:text-gray-400">
//                   {t.role}
//                 </span>
//               </motion.div>
//             ))}
//           </div>
//         </motion.div>
//       </motion.div>

//       {/* Footer (Scrollable) */}
//       <footer className="mt-16 text-center text-gray-600 dark:text-gray-400 text-sm">
//         <p>© {new Date().getFullYear()} ExamGenie. All rights reserved.</p>
//         <div className="flex justify-center gap-6 mt-3">
//           <a href="#" className="hover:text-blue-600">
//             Privacy Policy
//           </a>
//           <a href="#" className="hover:text-blue-600">
//             Terms of Service
//           </a>
//           <a href="#" className="hover:text-blue-600">
//             Contact
//           </a>
//         </div>
//       </footer>
//     </div>
//   );
// }



// import React from "react";
// import { Link } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// import { motion } from "framer-motion";
// import heroImage from "../assets/hero-illustration.png";

// // Variants for staggered animations
// const containerVariants = {
//   hidden: { opacity: 0 },
//   show: {
//     opacity: 1,
//     transition: { staggerChildren: 0.2, delayChildren: 0.3 },
//   },
// };

// const cardVariants = {
//   hidden: { opacity: 0, y: 40 },
//   show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
// };

// export default function Home() {
//   const { user } = useAuth();

//   const features = [
//     "📚 Add Topics",
//     "✍️ Manual Entry",
//     "💡 AI Generate",
//     "⚙️ Configure Paper",
//     "📤 Export & Email",
//     "🔍 Review & Edit",
//   ];

//   const steps = [
//     { step: "1️⃣", title: "Add Topics", desc: "Choose subjects & chapters easily." },
//     { step: "2️⃣", title: "Generate", desc: "AI creates quality questions instantly." },
//     { step: "3️⃣", title: "Export", desc: "Download or email PDF papers quickly." },
//   ];

//   const testimonials = [
//     {
//       name: "Dr. Meera Sharma",
//       role: "Professor, Delhi University",
//       feedback:
//         "ExamGenie saves me hours every week! AI-generated papers are accurate and formatted perfectly.",
//     },
//     {
//       name: "Arjun Patel",
//       role: "Teacher, Ahmedabad",
//       feedback:
//         "Super easy to add my own questions and mix them with AI-generated ones. Game changer for educators.",
//     },
//     {
//       name: "Sofia Khan",
//       role: "Lecturer, Bangalore",
//       feedback:
//         "The PDF export looks just like official university papers. My students love the variety of questions.",
//     },
//   ];

//   return (
//     <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 to-purple-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-500">
//       {/* Main Content */}
//       <div className="flex-grow px-4 py-12 flex items-center justify-center">
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           className="bg-white dark:bg-gray-900 shadow-2xl rounded-3xl p-10 max-w-7xl w-full"
//         >
//           {/* Hero Section */}
//           <div className="grid md:grid-cols-2 gap-10 items-center">
//             {/* Left Section */}
//             <div className="text-left">
//               <motion.h1
//                 initial={{ opacity: 0, x: -40 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 transition={{ duration: 0.8 }}
//                 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-purple-600 to-pink-500 mb-4"
//               >
//                 🧠 ExamGenie — AI Question Paper Generator
//               </motion.h1>
//               <motion.p
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 transition={{ delay: 0.3 }}
//                 className="text-gray-700 dark:text-gray-300 text-lg"
//               >
//                 Add topics, generate questions with AI, edit, and export as PDF or email directly —
//                 all from one dashboard.
//               </motion.p>

//               <motion.div
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 transition={{ delay: 0.6 }}
//                 className="flex flex-wrap gap-4 mt-6"
//               >
//                 {!user ? (
//                   <>
//                     <Link
//                       to="/register"
//                       className="bg-blue-600 text-white hover:bg-blue-700 transition px-6 py-3 rounded-xl shadow-lg hover:shadow-blue-300 dark:hover:shadow-blue-800 text-sm md:text-base"
//                     >
//                       🚀 Get Started
//                     </Link>
//                     <Link
//                       to="/login"
//                       className="border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition px-6 py-3 rounded-xl shadow-lg text-sm md:text-base"
//                     >
//                       🔑 Login
//                     </Link>
//                   </>
//                 ) : (
//                   <Link
//                     to="/dashboard"
//                     className="bg-blue-600 text-white hover:bg-blue-700 transition px-6 py-3 rounded-xl shadow-lg hover:shadow-blue-300 dark:hover:shadow-blue-800 text-sm md:text-base"
//                   >
//                     📊 Go to Dashboard
//                   </Link>
//                 )}
//               </motion.div>
//             </div>

//             {/* Right Section - Floating Hero */}
//             <motion.div
//               animate={{ y: [0, -15, 0] }}
//               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
//               className="flex justify-center"
//             >
//               <img
//                 src={heroImage}
//                 alt="AI Question Generator"
//                 className="w-72 md:w-96 drop-shadow-2xl"
//               />
//             </motion.div>
//           </div>

//           {/* Features Section */}
//           <motion.div
//             className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-12"
//             variants={containerVariants}
//             initial="hidden"
//             animate="show"
//           >
//             {features.map((item, i) => (
//               <motion.div
//                 key={i}
//                 variants={cardVariants}
//                 whileHover={{ scale: 1.05, boxShadow: "0px 8px 25px rgba(59,130,246,0.3)" }}
//                 className="transform transition-transform duration-300 bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md text-left border border-gray-100 dark:border-gray-700"
//               >
//                 <p className="text-gray-700 dark:text-gray-300 text-base font-medium">{item}</p>
//               </motion.div>
//             ))}
//           </motion.div>

//           {/* 3-Step Guide */}
//           <motion.div
//             className="mt-16"
//             variants={containerVariants}
//             initial="hidden"
//             animate="show"
//           >
//             <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600">
//               🚀 Get Started in 3 Easy Steps
//             </h2>
//             <div className="grid md:grid-cols-3 gap-6">
//               {steps.map((s, i) => (
//                 <motion.div
//                   key={i}
//                   variants={cardVariants}
//                   whileHover={{ scale: 1.05 }}
//                   className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 p-6 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700"
//                 >
//                   <div className="text-4xl mb-2">{s.step}</div>
//                   <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">
//                     {s.title}
//                   </h3>
//                   <p className="text-gray-600 dark:text-gray-400 text-sm">{s.desc}</p>
//                 </motion.div>
//               ))}
//             </div>
//           </motion.div>

//           {/* Testimonials */}
//           <motion.div
//             className="mt-16"
//             variants={containerVariants}
//             initial="hidden"
//             animate="show"
//           >
//             <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
//               💬 What Educators Say
//             </h2>
//             <div className="grid md:grid-cols-3 gap-6">
//               {testimonials.map((t, i) => (
//                 <motion.div
//                   key={i}
//                   variants={cardVariants}
//                   whileHover={{ scale: 1.05 }}
//                   className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700"
//                 >
//                   <p className="text-gray-600 dark:text-gray-300 mb-4 italic">"{t.feedback}"</p>
//                   <h4 className="font-semibold text-gray-800 dark:text-gray-200">{t.name}</h4>
//                   <span className="text-sm text-gray-500 dark:text-gray-400">{t.role}</span>
//                 </motion.div>
//               ))}
//             </div>
//           </motion.div>
//         </motion.div>
//       </div>

//       {/* Footer */}
//       <footer className="bg-gray-100 dark:bg-gray-900 text-gray-600 dark:text-gray-400 py-6 text-center border-t border-gray-200 dark:border-gray-700">
//         <p>
//           © {new Date().getFullYear()} <span className="font-semibold">ExamGenie</span>. Built with ❤️
//           for educators.
//         </p>
//       </footer>
//     </div>
//   );
// }




// import React, { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// import { motion } from "framer-motion";
// import heroImage from "../assets/hero-illustration.png";

// // Variants for staggered animations
// const containerVariants = {
//   hidden: { opacity: 0 },
//   show: {
//     opacity: 1,
//     transition: { staggerChildren: 0.2, delayChildren: 0.3 },
//   },
// };

// const cardVariants = {
//   hidden: { opacity: 0, y: 40 },
//   show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
// };

// export default function Home() {
//   const { user } = useAuth();
//   const [darkMode, setDarkMode] = useState(
//     () => localStorage.getItem("theme") === "dark"
//   );

//   // Apply theme to <html>
//   useEffect(() => {
//     if (darkMode) {
//       document.documentElement.classList.add("dark");
//       localStorage.setItem("theme", "dark");
//     } else {
//       document.documentElement.classList.remove("dark");
//       localStorage.setItem("theme", "light");
//     }
//   }, [darkMode]);

//   const features = [
//     "📚 Add Topics",
//     "✍️ Manual Entry",
//     "💡 AI Generate",
//     "⚙️ Configure Paper",
//     "📤 Export & Email",
//     "🔍 Review & Edit",
//   ];

//   const steps = [
//     { step: "1️⃣", title: "Add Topics", desc: "Choose subjects & chapters easily." },
//     { step: "2️⃣", title: "Generate", desc: "AI creates quality questions instantly." },
//     { step: "3️⃣", title: "Export", desc: "Download or email PDF papers quickly." },
//   ];

//   const testimonials = [
//     {
//       name: "Dr. Meera Sharma",
//       role: "Professor, Delhi University",
//       feedback:
//         "ExamGenie saves me hours every week! AI-generated papers are accurate and formatted perfectly.",
//     },
//     {
//       name: "Arjun Patel",
//       role: "Teacher, Ahmedabad",
//       feedback:
//         "Super easy to add my own questions and mix them with AI-generated ones. Game changer for educators.",
//     },
//     {
//       name: "Sofia Khan",
//       role: "Lecturer, Bangalore",
//       feedback:
//         "The PDF export looks just like official university papers. My students love the variety of questions.",
//     },
//   ];

//   return (
//     <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 to-purple-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-500">
//       {/* Header with Theme Toggle */}
//       <header className="flex justify-end p-4">
//         <button
//           onClick={() => setDarkMode(!darkMode)}
//           className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 shadow-md hover:scale-110 transition"
//         >
//           {darkMode ? "☀️" : "🌙"}
//         </button>
//       </header>

//       {/* Main Content */}
//       <div className="flex-grow px-4 py-12 flex items-center justify-center">
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           className="bg-white dark:bg-gray-900 shadow-2xl rounded-3xl p-10 max-w-7xl w-full"
//         >
//           {/* Hero Section */}
//           <div className="grid md:grid-cols-2 gap-10 items-center">
//             {/* Left Section */}
//             <div className="text-left">
//               <motion.h1
//                 initial={{ opacity: 0, x: -40 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 transition={{ duration: 0.8 }}
//                 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-purple-600 to-pink-500 mb-4"
//               >
//                 🧠 ExamGenie — AI Question Paper Generator
//               </motion.h1>
//               <motion.p
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 transition={{ delay: 0.3 }}
//                 className="text-gray-700 dark:text-gray-300 text-lg"
//               >
//                 Add topics, generate questions with AI, edit, and export as PDF or email directly —
//                 all from one dashboard.
//               </motion.p>

//               <motion.div
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 transition={{ delay: 0.6 }}
//                 className="flex flex-wrap gap-4 mt-6"
//               >
//                 {!user ? (
//                   <>
//                     <Link
//                       to="/register"
//                       className="bg-blue-600 text-white hover:bg-blue-700 transition px-6 py-3 rounded-xl shadow-lg hover:shadow-blue-300 dark:hover:shadow-blue-800 text-sm md:text-base"
//                     >
//                       🚀 Get Started
//                     </Link>
//                     <Link
//                       to="/login"
//                       className="border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition px-6 py-3 rounded-xl shadow-lg text-sm md:text-base"
//                     >
//                       🔑 Login
//                     </Link>
//                   </>
//                 ) : (
//                   <Link
//                     to="/dashboard"
//                     className="bg-blue-600 text-white hover:bg-blue-700 transition px-6 py-3 rounded-xl shadow-lg hover:shadow-blue-300 dark:hover:shadow-blue-800 text-sm md:text-base"
//                   >
//                     📊 Go to Dashboard
//                   </Link>
//                 )}
//               </motion.div>
//             </div>

//             {/* Right Section - Floating Hero */}
//             <motion.div
//               animate={{ y: [0, -15, 0] }}
//               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
//               className="flex justify-center"
//             >
//               <img
//                 src={heroImage}
//                 alt="AI Question Generator"
//                 className="w-72 md:w-96 drop-shadow-2xl"
//               />
//             </motion.div>
//           </div>

//           {/* Features Section */}
//           <motion.div
//             className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-12"
//             variants={containerVariants}
//             initial="hidden"
//             animate="show"
//           >
//             {features.map((item, i) => (
//               <motion.div
//                 key={i}
//                 variants={cardVariants}
//                 whileHover={{ scale: 1.05, boxShadow: "0px 8px 25px rgba(59,130,246,0.3)" }}
//                 className="transform transition-transform duration-300 bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md text-left border border-gray-100 dark:border-gray-700"
//               >
//                 <p className="text-gray-700 dark:text-gray-300 text-base font-medium">{item}</p>
//               </motion.div>
//             ))}
//           </motion.div>

//           {/* 3-Step Guide */}
//           <motion.div
//             className="mt-16"
//             variants={containerVariants}
//             initial="hidden"
//             animate="show"
//           >
//             <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600">
//               🚀 Get Started in 3 Easy Steps
//             </h2>
//             <div className="grid md:grid-cols-3 gap-6">
//               {steps.map((s, i) => (
//                 <motion.div
//                   key={i}
//                   variants={cardVariants}
//                   whileHover={{ scale: 1.05 }}
//                   className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 p-6 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700"
//                 >
//                   <div className="text-4xl mb-2">{s.step}</div>
//                   <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">
//                     {s.title}
//                   </h3>
//                   <p className="text-gray-600 dark:text-gray-400 text-sm">{s.desc}</p>
//                 </motion.div>
//               ))}
//             </div>
//           </motion.div>

//           {/* Testimonials */}
//           <motion.div
//             className="mt-16"
//             variants={containerVariants}
//             initial="hidden"
//             animate="show"
//           >
//             <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
//               💬 What Educators Say
//             </h2>
//             <div className="grid md:grid-cols-3 gap-6">
//               {testimonials.map((t, i) => (
//                 <motion.div
//                   key={i}
//                   variants={cardVariants}
//                   whileHover={{ scale: 1.05 }}
//                   className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700"
//                 >
//                   <p className="text-gray-600 dark:text-gray-300 mb-4 italic">"{t.feedback}"</p>
//                   <h4 className="font-semibold text-gray-800 dark:text-gray-200">{t.name}</h4>
//                   <span className="text-sm text-gray-500 dark:text-gray-400">{t.role}</span>
//                 </motion.div>
//               ))}
//             </div>
//           </motion.div>
//         </motion.div>
//       </div>

//       {/* Footer */}
//       <footer className="bg-gray-100 dark:bg-gray-900 text-gray-600 dark:text-gray-400 py-6 text-center border-t border-gray-200 dark:border-gray-700">
//         <p>
//           © {new Date().getFullYear()} <span className="font-semibold">ExamGenie</span>. Built with ❤️
//           for educators.
//         </p>
//       </footer>
//     </div>
//   );
// }




import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { motion } from "framer-motion";
import heroImage from "../assets/hero-illustration.png";

export default function Home() {
  const { user } = useAuth();

  const features = [
    " Add Topics",
    " Manual Entry",
    " AI Generate",
    " Configure Paper",
    " Export & Email",
    " Review & Edit",
  ];

  const steps = [
    {
      title: "Step 1: Add Topics",
      desc: "Input Your Syllabus Topics Or Import Them From a File.",
    },
    {
      title: "Step 2: Generate / Add Questions",
      desc: "Use AI To Generate Or Manually Add Your Own Questions.",
    },
    {
      title: "Step 3: Export As PDF",
      desc: "Download A Polished University-Style Exam Paper Instantly.",
    },
  ];

  const testimonials = [
    {
      quote:
        "ExamGenie Saved Me Hours Of Manual Work! The AI-Generated Questions Are Spot On.",
      name: "Dr. Ananya Sharma",
      role: "Assistant Professor",
    },
    {
      quote:
        "The Export PDF Format Looks Professional. My Students Loved The Variety Of Questions.",
      name: "Prof. Raj Patel",
      role: "HOD, Computer Science",
    },
    {
      quote:
        "Super Easy To Use — Add Topics, Generate, Export. I Recommend This To Every Teacher.",
      name: "Meera Joshi",
      role: "Lecturer",
    },
  ];

  // Stagger animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.25 },
    },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-900 via-gray-800 to-black text-gray-100">
      {/* Main Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex-grow px-6 py-16 flex items-center justify-center"
      >
        <div className="bg-gray-900/70 shadow-2xl rounded-3xl p-10 max-w-7xl w-full backdrop-blur-lg">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Section */}
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-500 bg-clip-text text-transparent mb-6">
                🧠 ExamGenie — AI Question Paper Generator
              </h1>
              <p className="text-gray-300 text-lg leading-relaxed">
                Create Exam Papers Effortlessly. Add Topics, Generate Questions
                With AI, Review, And Export As a Polished PDF.
              </p>
              <div className="flex flex-wrap gap-4 mt-8">
                {!user ? (
                  <>
                    <Link
                      to="/register"
                      className="bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:opacity-90 transition px-6 py-3 rounded-xl shadow-lg text-sm md:text-base"
                    >
                       Get Started
                    </Link>
                    <Link
                      to="/login"
                      className="border border-blue-500 text-blue-400 hover:bg-blue-600 hover:text-white transition px-6 py-3 rounded-xl shadow-lg text-sm md:text-base"
                    >
                       Login
                    </Link>
                  </>
                ) : (
                  <Link
                    to="/dashboard"
                    className="bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:opacity-90 transition px-6 py-3 rounded-xl shadow-lg text-sm md:text-base"
                  >
                     Go To Dashboard
                  </Link>
                )}
              </div>
            </div>

            {/* Right Section - Hero Image */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="flex justify-center"
            >
              <img
                src={heroImage}
                alt="AI Question Generator"
                className="w-80 md:w-96 drop-shadow-2xl"
              />
            </motion.div>
          </div>

          {/* Features Section */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-16"
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >
            {features.map((item, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                className="bg-gray-800/80 hover:bg-gray-800 transition p-6 rounded-2xl shadow-lg border border-gray-700"
              >
                <p className="text-gray-200 font-medium">{item}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* 3 Step Guide */}
          <motion.div
            className="mt-20 text-center"
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >
            <h2 className="text-3xl font-bold mb-10 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              ✨ How It Works
            </h2>
            <div className="grid md:grid-cols-3 gap-10">
              {steps.map((s, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="bg-gray-800/80 p-8 rounded-2xl shadow-lg border border-gray-700 hover:scale-105 transform transition"
                >
                  <h3 className="text-xl font-semibold mb-3 text-blue-300">
                    {s.title}
                  </h3>
                  <p className="text-gray-300">{s.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Testimonials */}
          <motion.div
            className="mt-20 text-center"
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >
            <h2 className="text-3xl font-bold mb-10 bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent">
              ❤️ Loved by Educators
            </h2>
            <div className="grid md:grid-cols-3 gap-10">
              {testimonials.map((t, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="bg-gray-800/80 p-8 rounded-2xl shadow-lg border border-gray-700 hover:scale-105 transform transition"
                >
                  <p className="italic text-gray-200 mb-4">“{t.quote}”</p>
                  <p className="font-semibold text-blue-300">{t.name}</p>
                  <p className="text-gray-400 text-sm">{t.role}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Footer */}
      <footer className="bg-gray-950 text-gray-400 text-center py-6 text-sm border-t border-gray-800">
        © {new Date().getFullYear()} ExamGenie. Built With ❤️ For educators.
      </footer>
    </div>
  );
}



