// import React, { useEffect, useState } from "react";
// import QuestionCard from "../components/QuestionCard";
// import { listQuestions, saveQuestions } from "../services/questionService";

// export default function ManualQuestions() {
//   const [unsaved, setUnsaved] = useState([]);
//   const [existing, setExisting] = useState([]);

//   const loadExisting = async () => {
//     try {
//       const { data } = await listQuestions();
//       setExisting(data.questions || []);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   useEffect(()=>{ loadExisting(); }, []);

//   const addEmpty = () => setUnsaved(s => [...s, { type: "mcq", text: "", options: ["", "", "", ""], answer: "" }]);

//   const update = (i, q) => { const copy = [...unsaved]; copy[i]=q; setUnsaved(copy); };
//   const remove = (i) => { const copy = [...unsaved]; copy.splice(i,1); setUnsaved(copy); };

//   const saveAll = async () => {
//     const valid = unsaved.filter(q=>q.type && q.text);
//     if (!valid.length) return alert("Add at least one valid question");
//     try {
//       const { data } = await saveQuestions(valid);
//       if (!data?.ok) throw new Error(data?.message || "Save failed");
//       alert(`Saved ${data.savedCount || data.count || 0}`);
//       setUnsaved([]);
//       loadExisting();
//     } catch (err) { alert(err.message || "Save error"); }
//   };

//   return (
//     <div className="grid lg:grid-cols-2 gap-6">
//       <div>
//         <div className="flex justify-between items-center mb-3">
//           <h3 className="font-semibold">Manual Entry</h3>
//           <button onClick={addEmpty} className="px-3 py-1 bg-indigo-600 text-white rounded">Add Question</button>
//         </div>
//         <div className="space-y-3">
//           {unsaved.length === 0 && <p className="text-sm text-slate-500">No unsaved questions.</p>}
//           {unsaved.map((q,i)=> <QuestionCard key={i} q={q} onChange={(u)=>update(i,u)} onRemove={()=>remove(i)} />)}
//           {unsaved.length > 0 && <div className="flex justify-end"><button onClick={saveAll} className="px-4 py-2 bg-emerald-600 text-white rounded">Save All</button></div>}
//         </div>
//       </div>

//       <div className="bg-white p-4 rounded shadow">
//         <h3 className="font-semibold mb-3">Saved Questions</h3>
//         <ul className="space-y-2 text-sm">
//           {existing.length === 0 ? <p className="text-sm text-slate-500">No saved questions.</p> : existing.map(q=> <li key={q._id} className="border rounded p-2">{q.text}</li>)}
//         </ul>
//       </div>
//     </div>
//   );
// }




import React, { useEffect, useState } from "react";
import QuestionCard from "../components/QuestionCard";
import { listQuestions, saveQuestions } from "../services/questionService";
import { motion } from "framer-motion";

// Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};
const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function ManualQuestions() {
  const [unsaved, setUnsaved] = useState([]);
  const [existing, setExisting] = useState([]);

  const loadExisting = async () => {
    try {
      const { data } = await listQuestions();
      setExisting(data.questions || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadExisting();
  }, []);

  const addEmpty = () =>
    setUnsaved((s) => [
      ...s,
      { type: "mcq", text: "", options: ["", "", "", ""], answer: "" },
    ]);

  const update = (i, q) => {
    const copy = [...unsaved];
    copy[i] = q;
    setUnsaved(copy);
  };
  const remove = (i) => {
    const copy = [...unsaved];
    copy.splice(i, 1);
    setUnsaved(copy);
  };

  const saveAll = async () => {
    const valid = unsaved.filter((q) => q.type && q.text);
    if (!valid.length) return alert("Add at least one valid question");
    try {
      const { data } = await saveQuestions(valid);
      if (!data?.ok) throw new Error(data?.message || "Save failed");
      alert(`Saved ${data.savedCount || data.count || 0}`);
      setUnsaved([]);
      loadExisting();
    } catch (err) {
      alert(err.message || "Save error");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-900 via-gray-800 to-black text-gray-100 px-6 py-12">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto w-full"
      >
        {/* Manual Entry Section */}
        <motion.div
          variants={itemVariants}
          className="bg-gray-900/70 backdrop-blur-lg rounded-2xl shadow-xl p-6 border border-gray-700"
        >
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              ✍️ Manual Entry
            </h3>
            <button
              onClick={addEmpty}
              className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl shadow-md hover:opacity-90 transition"
            >
               Add Question
            </button>
          </div>

          <div className="space-y-4">
            {unsaved.length === 0 && (
              <p className="text-sm text-gray-400">
                No Unsaved Questions. Start By Adding One.
              </p>
            )}

            {unsaved.map((q, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="bg-gray-800/70 rounded-xl p-4 shadow-md border border-gray-700"
              >
                <QuestionCard
                  q={q}
                  onChange={(u) => update(i, u)}
                  onRemove={() => remove(i)}
                />
              </motion.div>
            ))}

            {unsaved.length > 0 && (
              <div className="flex justify-end pt-4">
                <button
                  onClick={saveAll}
                  className="px-6 py-2 bg-gradient-to-r from-emerald-600 to-teal-500 text-white font-semibold rounded-xl shadow-md hover:opacity-90 transition"
                >
                   Save All
                </button>
              </div>
            )}
          </div>
        </motion.div>

        {/* Saved Questions Section */}
        <motion.div
          variants={itemVariants}
          className="bg-gray-900/70 backdrop-blur-lg rounded-2xl shadow-xl p-6 border border-gray-700"
        >
          <h3 className="text-xl font-bold mb-6 bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent">
            📚 Saved Questions
          </h3>

          <ul className="space-y-3">
            {existing.length === 0 ? (
              <p className="text-sm text-gray-400">No Saved Questions.</p>
            ) : (
              existing.map((q) => (
                <motion.li
                  key={q._id}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02 }}
                  className="bg-gray-800/70 p-3 rounded-xl border border-gray-700 shadow-sm text-gray-200"
                >
                  {q.text}
                </motion.li>
              ))
            )}
          </ul>
        </motion.div>
      </motion.div>
    </div>
  );
}
