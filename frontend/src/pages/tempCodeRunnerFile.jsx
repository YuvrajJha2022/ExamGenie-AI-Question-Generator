import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { motion } from "framer-motion";
import heroImage from "../assets/hero-illustration.png";

export default function Home() {
  const { user } = useAuth();

  const features = [
    "📚 Add Topics",
    "✍️ Manual Entry",
    "💡 AI Generate",
    "⚙️ Configure Paper",
    "📤 Export & Email",
    "🔍 Review & Edit",
  ];

  const steps = [
    {
      title: "Step 1: Add Topics",
      desc: "Input your syllabus topics or import them from a file.",
    },
    {
      title: "Step 2: Generate / Add Questions",
      desc: "Use AI to generate or manually add your own questions.",
    },
    {
      title: "Step 3: Export as PDF",
      desc: "Download a polished university-style exam paper instantly.",
    },
  ];

  const testimonials = [
    {
      quote:
        "ExamGenie saved me hours of manual work! The AI-generated questions are spot on.",
      name: "Dr. Ananya Sharma",
      role: "Assistant Professor",
    },
    {
      quote:
        "The export PDF format looks professional. My students loved the variety of questions.",
      name: "Prof. Raj Patel",
      role: "HOD, Computer Science",
    },
    {
      quote:
        "Super easy to use — add topics, generate, export. I recommend this to every teacher.",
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
                Create exam papers effortlessly. Add topics, generate questions
                with AI, review, and export as a polished PDF.
              </p>
              <div className="flex flex-wrap gap-4 mt-8">
                {!user ? (
                  <>
                    <Link
                      to="/register"
                      className="bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:opacity-90 transition px-6 py-3 rounded-xl shadow-lg text-sm md:text-base"
                    >
                      🚀 Get Started
                    </Link>
                    <Link
                      to="/login"
                      className="border border-blue-500 text-blue-400 hover:bg-blue-600 hover:text-white transition px-6 py-3 rounded-xl shadow-lg text-sm md:text-base"
                    >
                      🔑 Login
                    </Link>
                  </>
                ) : (
                  <Link
                    to="/dashboard"
                    className="bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:opacity-90 transition px-6 py-3 rounded-xl shadow-lg text-sm md:text-base"
                  >
                    📊 Go to Dashboard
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
        © {new Date().getFullYear()} ExamGenie. Built with ❤️ for educators.
      </footer>
    </div>
  );
}




