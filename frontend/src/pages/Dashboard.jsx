// import React from "react";
// import { Link } from "react-router-dom";

// export default function Dashboard() {
//   const cards = [
//     { to: "/add-topics", title: "Add Topics", emoji: "📚" },
//     { to: "/manual", title: "Manual Entry", emoji: "✍️" },
//     { to: "/ai-generate", title: "AI Generate", emoji: "💡" },
//     { to: "/configure", title: "Configure Paper", emoji: "⚙️" },
//     { to: "/review", title: "Review & Edit", emoji: "🔍" },
//     { to: "/export", title: "Export & Email", emoji: "📤" }
//   ];

//   return (
//     <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
//       {cards.map(c => (
//         <Link key={c.to} to={c.to} className="bg-white p-4 rounded shadow hover:shadow-md flex items-center gap-3">
//           <div className="text-2xl">{c.emoji}</div>
//           <div className="font-medium">{c.title}</div>
//         </Link>
//       ))}
//     </div>
//   );
// }




import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Dashboard() {
  const cards = [
    { to: "/add-topics", title: "Add Topics", emoji: "" },
    { to: "/manual", title: "Manual Entry", emoji: "" },
    { to: "/ai-generate", title: "AI Generate", emoji: "" },
    { to: "/configure", title: "Configure Paper", emoji: "" },
    { to: "/review", title: "Review & Edit", emoji: "" },
    { to: "/export", title: "Export & Email", emoji: "" },
  ];

  // Animation variants (for staggered card entrance)
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-900 via-gray-800 to-black text-gray-100 px-6 py-16">
      <div className="max-w-6xl mx-auto w-full">
        {/* Header */}
        <h1 className="text-4xl md:text-5xl font-extrabold text-center mb-12 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-500 bg-clip-text text-transparent">
          📊 Dashboard
        </h1>

        {/* Cards */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          {cards.map((c, i) => (
            <motion.div
              key={c.to}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              className="bg-gray-800/80 hover:bg-gray-800 transition p-6 rounded-2xl shadow-lg border border-gray-700 cursor-pointer"
            >
              <Link to={c.to} className="flex items-center gap-4">
                <div className="text-3xl">{c.emoji}</div>
                <div className="text-lg font-semibold text-gray-200">
                  {c.title}
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="mt-16 bg-gray-950 text-gray-400 text-center py-6 text-sm border-t border-gray-800">
        © {new Date().getFullYear()} ExamGenie. Built with ❤️ for educators.
      </footer>
    </div>
  );
}
