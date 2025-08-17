// import React, { useEffect, useState } from "react";
// import { createTopic, listTopics } from "../services/topicService";

// export default function AddTopics() {
//   const [name, setName] = useState("");
//   const [topics, setTopics] = useState([]);

//   const load = async () => {
//     try {
//       const { data } = await listTopics();
//       setTopics(data.topics || []);
//     } catch (e) {
//       console.error(e);
//       alert("Failed to load topics");
//     }
//   };

//   useEffect(()=>{ load(); }, []);

//   const add = async (e) => {
//     e.preventDefault();
//     if (!name.trim()) return;
//     try {
//       await createTopic({ name, description: "" });
//       setName("");
//       load();
//     } catch (err) {
//       alert(err.response?.data?.message || "Failed to create topic");
//     }
//   };

//   return (
//     <div className="grid md:grid-cols-2 gap-6">
//       <form onSubmit={add} className="bg-white p-4 rounded shadow">
//         <h3 className="font-semibold mb-2">Create Topic</h3>
//         <input value={name} onChange={(e)=>setName(e.target.value)} placeholder="Topic name" className="w-full border p-2 rounded mb-2" />
//         <button className="bg-indigo-600 text-white px-4 py-2 rounded">Add Topic</button>
//       </form>

//       <div className="bg-white p-4 rounded shadow">
//         <h3 className="font-semibold mb-2">Topics</h3>
//         <ul className="space-y-2">
//           {topics.map(t => <li key={t._id} className="border rounded p-2">{t.name}</li>)}
//           {!topics.length && <p className="text-sm text-slate-500">No topics yet.</p>}
//         </ul>
//       </div>
//     </div>
//   );
// }



import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { createTopic, listTopics } from "../services/topicService";

export default function AddTopics() {
  const [name, setName] = useState("");
  const [topics, setTopics] = useState([]);

  const load = async () => {
    try {
      const { data } = await listTopics();
      setTopics(data.topics || []);
    } catch (e) {
      console.error(e);
      alert("Failed to load topics");
    }
  };

  useEffect(() => {
    load();
  }, []);

  const add = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    try {
      await createTopic({ name, description: "" });
      setName("");
      load();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to create topic");
    }
  };

  // animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.25 },
    },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-900 via-gray-800 to-black text-gray-100 px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex-grow max-w-6xl mx-auto w-full"
      >
        <div className="bg-gray-900/70 shadow-2xl rounded-3xl p-10 backdrop-blur-lg">
          <h1 className="text-3xl md:text-4xl font-extrabold text-center mb-10 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-500 bg-clip-text text-transparent">
             Manage Topics
          </h1>

          <motion.div
            className="grid md:grid-cols-2 gap-10"
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >
            {/* Create Topic Form */}
            <motion.form
              onSubmit={add}
              variants={itemVariants}
              className="bg-gray-800/80 p-8 rounded-2xl shadow-lg border border-gray-700"
            >
              <h3 className="text-xl font-semibold mb-4 text-blue-300">
                 Create Topic
              </h3>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter Topic Name"
                className="w-full bg-gray-900 border border-gray-700 p-3 rounded-xl text-gray-200 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl shadow-lg hover:opacity-90 transition">
                Add Topic
              </button>
            </motion.form>

            {/* Topic List */}
            <motion.div
              variants={itemVariants}
              className="bg-gray-800/80 p-8 rounded-2xl shadow-lg border border-gray-700"
            >
              <h3 className="text-xl font-semibold mb-4 text-purple-300">
                 Your Topics
              </h3>
              <ul className="space-y-3">
                {topics.map((t) => (
                  <motion.li
                    key={t._id}
                    whileHover={{ scale: 1.03 }}
                    className="bg-gray-900 p-4 rounded-xl border border-gray-700 text-gray-200 shadow-md"
                  >
                    {t.name}
                  </motion.li>
                ))}
                {!topics.length && (
                  <p className="text-sm text-gray-500">No Topics Yet.</p>
                )}
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
