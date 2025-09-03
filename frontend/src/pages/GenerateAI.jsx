// import React, { useState } from "react";
// import { generate } from "../services/aiService";
// import { useQ } from "../context/QuestionContext";
// import QuestionCard from "../components/QuestionCard";
// import { saveQuestions } from "../services/questionService";

// export default function GenerateAI() {
//   const { generated, setGenerated } = useQ();
//   const [topicsText, setTopicsText] = useState("");
//   const [mcq, setMcq] = useState(5);
//   const [subj, setSubj] = useState(2);
//   const [difficulty, setDifficulty] = useState("medium");
//   const [loading, setLoading] = useState(false);

//   const submit = async (e) => {
//     e?.preventDefault();
//     setLoading(true);
//     try {
//       const payload = {
//         topics: topicsText.split(",").map(s => s.trim()).filter(Boolean),
//         num_mcq: Number(mcq),
//         num_subj: Number(subj),
//         difficulty
//       };
//       const { data } = await generate(payload);
//       if (!data?.ok) throw new Error(data?.message || "AI failed");
//       setGenerated(data.questions || []);
//     } catch (err) {
//       alert(err.message || "AI generation error");
//     } finally { setLoading(false); }
//   };

//   const update = (i, q) => {
//     const copy = [...generated]; copy[i] = q; setGenerated(copy);
//   };
//   const remove = (i) => { const copy = [...generated]; copy.splice(i,1); setGenerated(copy); };

//   const saveAll = async () => {
//     try {
//       const { data } = await saveQuestions(generated);
//       if (!data?.ok) throw new Error(data?.message || "Save failed");
//       alert(`Saved ${data.savedCount || data.count || 0} questions`);
//     } catch (err) {
//       alert(err.message || "Save error");
//     }
//   };

//   return (
//     <div className="grid lg:grid-cols-3 gap-6">
//       <form onSubmit={submit} className="lg:col-span-1 bg-white p-4 rounded shadow">
//         <h3 className="font-semibold mb-2">AI Generation</h3>
//         <label className="text-sm">Topics (comma separated)</label>
//         <input value={topicsText} onChange={(e)=>setTopicsText(e.target.value)} placeholder="Algebra, Quadratics" className="w-full border p-2 rounded mb-2" />
//         <div className="grid grid-cols-2 gap-2 mb-2">
//           <input value={mcq} onChange={(e)=>setMcq(e.target.value)} className="border p-2 rounded" />
//           <input value={subj} onChange={(e)=>setSubj(e.target.value)} className="border p-2 rounded" />
//         </div>
//         <select value={difficulty} onChange={(e)=>setDifficulty(e.target.value)} className="w-full border p-2 rounded mb-3">
//           <option>easy</option><option>medium</option><option>hard</option>
//         </select>
//         <button disabled={loading} className="w-full bg-indigo-600 text-white p-2 rounded">{loading ? "Generating..." : "Generate"}</button>
//       </form>

//       <div className="lg:col-span-2 space-y-3">
//         {generated.length === 0 ? <div className="text-slate-500">No generated questions yet.</div> :
//           <>
//             {generated.map((q,i)=>(
//               <QuestionCard key={i} q={q} onChange={(u)=>update(i,u)} onRemove={()=>remove(i)} />
//             ))}
//             <div className="flex justify-end">
//               <button onClick={saveAll} className="px-4 py-2 bg-emerald-600 text-white rounded">Save All</button>
//             </div>
//           </>}
//       </div>
//     </div>
//   );
// }




import React, { useState } from "react";
import { generate } from "../services/aiService";
import { useQ } from "../context/QuestionContext";
import QuestionCard from "../components/QuestionCard";
import { saveQuestions } from "../services/questionService";
import { motion } from "framer-motion";

export default function GenerateAI() {
  const { generated, setGenerated } = useQ();
  const [topicsText, setTopicsText] = useState("");
  const [mcq, setMcq] = useState(5);
  const [subj, setSubj] = useState(2);
  const [difficulty, setDifficulty] = useState("medium");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e?.preventDefault();
    setLoading(true);
    try {
      const payload = {
        topics: topicsText.split(",").map(s => s.trim()).filter(Boolean),
        num_mcq: Number(mcq),
        num_subj: Number(subj),
        difficulty,
      };
      const { data } = await generate(payload);
      if (!data?.ok) throw new Error(data?.message || "AI failed");
      setGenerated(data.questions || []);
    } catch (err) {
      alert(err.message || "AI generation error");
    } finally {
      setLoading(false);
    }
  };

  const update = (i, q) => {
    const copy = [...generated];
    copy[i] = q;
    setGenerated(copy);
  };

  const remove = (i) => {
    const copy = [...generated];
    copy.splice(i, 1);
    setGenerated(copy);
  };

  const saveAll = async () => {
    try {
      const { data } = await saveQuestions(generated);
      if (!data?.ok) throw new Error(data?.message || "Save failed");
      alert(`Saved ${data.savedCount || data.count || 0} questions`);
    } catch (err) {
      alert(err.message || "Save error");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-900 via-gray-800 to-black text-gray-100 px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl w-full mx-auto flex-grow grid lg:grid-cols-3 gap-8"
      >
        {/* Sidebar Form */}
        <motion.form
          onSubmit={submit}
          className="lg:col-span-1 bg-gray-900/70 backdrop-blur-lg rounded-2xl shadow-xl p-6 border border-gray-700"
          whileHover={{ scale: 1.01 }}
        >
          <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            🤖 AI Generation
          </h3>

          <label className="block text-sm text-gray-300 mb-1">
            Enter Any Topics
          </label>
          <input
            value={topicsText}
            onChange={(e) => setTopicsText(e.target.value)}
            placeholder="Algebra, Quadratics"
            className="w-full bg-gray-800 text-gray-200 border border-gray-700 p-3 rounded-xl mb-4 focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm text-gray-300 mb-1">MCQs</label>
              <input
                value={mcq}
                onChange={(e) => setMcq(e.target.value)}
                className="w-full bg-gray-800 text-gray-200 border border-gray-700 p-3 rounded-xl focus:ring-2 focus:ring-purple-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">
                Subjective
              </label>
              <input
                value={subj}
                onChange={(e) => setSubj(e.target.value)}
                className="w-full bg-gray-800 text-gray-200 border border-gray-700 p-3 rounded-xl focus:ring-2 focus:ring-purple-500 outline-none"
              />
            </div>
          </div>

          <label className="block text-sm text-gray-300 mb-1">Difficulty</label>
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="w-full bg-gray-800 text-gray-200 border border-gray-700 p-3 rounded-xl mb-6 focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option>Easy</option>
            <option>Medium</option>
            <option>Hard</option>
          </select>

          <button
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl shadow-lg hover:opacity-90 transition"
          >
            {loading ? " Generating..." : " Generate"}
          </button>
        </motion.form>

        {/* Generated Questions Section */}
        <motion.div
          className="lg:col-span-2 bg-gray-900/70 backdrop-blur-lg rounded-2xl shadow-xl p-6 border border-gray-700"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent">
            📜 Generated Questions
          </h3>

          {generated.length === 0 ? (
            <div className="text-gray-400 italic text-center py-12">
              No Generated Questions Yet. Enter Topics And Click{" "}
              <span className="text-blue-400 font-semibold">Generate</span>.
            </div>
          ) : (
            <>
              <div className="space-y-4">
                {generated.map((q, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <QuestionCard
                      q={q}
                      onChange={(u) => update(i, u)}
                      onRemove={() => remove(i)}
                    />
                  </motion.div>
                ))}
              </div>

              <div className="flex justify-end mt-6">
                <button
                  onClick={saveAll}
                  className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-green-500 text-white rounded-xl shadow-lg hover:opacity-90 transition"
                >
                   Save All
                </button>
              </div>
            </>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
}








