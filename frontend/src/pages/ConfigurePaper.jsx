// import React, { useState } from "react";
// import { useQ } from "../context/QuestionContext";

// export default function ConfigurePaper() {
//   const { paperConfig, setPaperConfig } = useQ();
//   const [cfg, setCfg] = useState(paperConfig || { time: 60, marks: 100, shuffle: false });

//   const save = () => {
//     setPaperConfig(cfg);
//     alert("Settings saved");
//   };

//   return (
//     <div className="bg-white p-4 rounded shadow max-w-lg">
//       <h3 className="font-semibold mb-3">Configure Paper</h3>
//       <div className="grid grid-cols-2 gap-3">
//         <div>
//           <label className="text-sm">Time (mins)</label>
//           <input type="number" value={cfg.time} onChange={(e)=>setCfg({...cfg,time:Number(e.target.value)})} className="w-full border p-2 rounded" />
//         </div>
//         <div>
//           <label className="text-sm">Total Marks</label>
//           <input type="number" value={cfg.marks} onChange={(e)=>setCfg({...cfg,marks:Number(e.target.value)})} className="w-full border p-2 rounded" />
//         </div>
//       </div>
//       <label className="inline-flex items-center gap-2 mt-3">
//         <input type="checkbox" checked={cfg.shuffle} onChange={(e)=>setCfg({...cfg,shuffle:e.target.checked})} />
//         <span className="text-sm">Shuffle questions</span>
//       </label>
//       <div className="mt-4 flex justify-end"><button onClick={save} className="px-4 py-2 bg-indigo-600 text-white rounded">Save</button></div>
//     </div>
//   );
// }



import React, { useState } from "react";
import { useQ } from "../context/QuestionContext";
import { motion } from "framer-motion";

export default function ConfigurePaper() {
  const { paperConfig, setPaperConfig } = useQ();
  const [cfg, setCfg] = useState(
    paperConfig || { time: 60, marks: 100, shuffle: false }
  );

  const save = () => {
    setPaperConfig(cfg);
    alert(" Settings saved!");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black text-gray-100 px-6 py-16">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-gray-100 shadow-2xl rounded-3xl p-8 max-w-lg w-full border border-gray-700 backdrop-blur-lg"
    >
      <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-500 bg-clip-text text-transparent">
         Configure Paper
      </h3>

      <div className="grid grid-cols-2 gap-6">
        <div className="flex flex-col">
          <label className="text-sm text-gray-300 mb-2">⏱ Time (mins)</label>
          <input
            type="number"
            value={cfg.time}
            onChange={(e) =>
              setCfg({ ...cfg, time: Number(e.target.value) })
            }
            className="w-full p-3 rounded-xl bg-gray-800/70 border border-gray-700 text-gray-100 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>
        <div className="flex flex-col">
          <label className="text-sm text-gray-300 mb-2"> Total Marks</label>
          <input
            type="number"
            value={cfg.marks}
            onChange={(e) =>
              setCfg({ ...cfg, marks: Number(e.target.value) })
            }
            className="w-full p-3 rounded-xl bg-gray-800/70 border border-gray-700 text-gray-100 focus:ring-2 focus:ring-purple-500 focus:outline-none"
          />
        </div>
      </div>

      <label className="inline-flex items-center gap-2 mt-6 cursor-pointer">
        <input
          type="checkbox"
          checked={cfg.shuffle}
          onChange={(e) => setCfg({ ...cfg, shuffle: e.target.checked })}
          className="w-5 h-5 text-purple-500 bg-gray-800 border-gray-600 rounded focus:ring-purple-500"
        />
        <span className="text-sm text-gray-300"> Shuffle questions</span>
      </label>

      <div className="mt-8 flex justify-end">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={save}
          className="px-6 py-3 rounded-xl shadow-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:opacity-90 transition text-sm md:text-base"
        >
           Save Settings
        </motion.button>
      </div>
    </motion.div>
    </div>
  );
}
