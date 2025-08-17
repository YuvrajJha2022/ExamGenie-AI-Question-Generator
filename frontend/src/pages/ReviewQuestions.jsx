// import React from "react";
// import { useQ } from "../context/QuestionContext";
// import QuestionCard from "../components/QuestionCard";
// import { saveQuestions } from "../services/questionService";

// export default function ReviewQuestions() {
//   const { generated, setGenerated } = useQ();

//   const update = (i, q) => { const c=[...generated]; c[i]=q; setGenerated(c); };
//   const remove = (i) => { const c=[...generated]; c.splice(i,1); setGenerated(c); };

//   const saveAll = async () => {
//     try {
//       const { data } = await saveQuestions(generated);
//       if (!data?.ok) throw new Error(data?.message || "Save failed");
//       alert(`Saved ${data.savedCount || data.count || 0}`);
//     } catch (err) { alert(err.message || "Save error"); }
//   };

//   return (
//     <div>
//       <h3 className="font-semibold mb-3">Review & Edit</h3>
//       {generated.length === 0 ? <p className="text-slate-500">Nothing to review.</p> : (
//         <>
//           {generated.map((q,i)=> <QuestionCard key={i} q={q} onChange={(u)=>update(i,u)} onRemove={()=>remove(i)} />)}
//           <div className="flex justify-end mt-3"><button onClick={saveAll} className="px-4 py-2 bg-emerald-600 text-white rounded">Save All</button></div>
//         </>
//       )}
//     </div>
//   );
// }




import React from "react";
import { useQ } from "../context/QuestionContext";
import QuestionCard from "../components/QuestionCard";
import { saveQuestions } from "../services/questionService";
import { motion } from "framer-motion";

export default function ReviewQuestions() {
  const { generated, setGenerated } = useQ();

  const update = (i, q) => {
    const c = [...generated];
    c[i] = q;
    setGenerated(c);
  };

  const remove = (i) => {
    const c = [...generated];
    c.splice(i, 1);
    setGenerated(c);
  };

  const saveAll = async () => {
    try {
      const { data } = await saveQuestions(generated);
      if (!data?.ok) throw new Error(data?.message || "Save failed");
      alert(`Saved ${data.savedCount || data.count || 0}`);
    } catch (err) {
      alert(err.message || "Save error");
    }
  };

  // Animation variants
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

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-900 via-gray-800 to-black text-gray-100">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex-grow px-6 py-16 flex items-center justify-center"
      >
        <div className="bg-gray-900/70 shadow-2xl rounded-3xl p-10 max-w-5xl w-full backdrop-blur-lg">
          <h3 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-500 bg-clip-text text-transparent mb-10 text-center">
            ✍️ Review & Edit Questions
          </h3>

          {generated.length === 0 ? (
            <p className="text-gray-400 text-center text-lg">
              Nothing To Review. Generate Some Questions First !!
            </p>
          ) : (
            <motion.div
              className="space-y-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {generated.map((q, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="bg-gray-800/80 p-6 rounded-2xl shadow-lg border border-gray-700 hover:scale-[1.02] transform transition"
                >
                  <QuestionCard
                    q={q}
                    onChange={(u) => update(i, u)}
                    onRemove={() => remove(i)}
                  />
                </motion.div>
              ))}

              <div className="flex justify-end mt-6">
                <button
                  onClick={saveAll}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl shadow-lg hover:opacity-90 transition"
                >
                   Save All
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Footer */}
      <footer className="bg-gray-950 text-gray-400 text-center py-6 text-sm border-t border-gray-800">
        © {new Date().getFullYear()} ExamGenie. Built With ❤️ For Educators.
      </footer>
    </div>
  );
}
