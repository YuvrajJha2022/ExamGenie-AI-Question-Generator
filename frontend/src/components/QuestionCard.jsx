// import React from "react";

// export default function QuestionCard({ q, onChange, onRemove }) {
//   const setField = (k, v) => onChange?.({ ...q, [k]: v });

//   return (
//     <div className="bg-white border rounded p-3 shadow-sm">
//       <div className="flex gap-2 mb-2">
//         <select className="border p-1 rounded" value={q.type} onChange={(e) => setField("type", e.target.value)}>
//           <option value="mcq">mcq</option>
//           <option value="subjective">subjective</option>
//         </select>
//         <select className="border p-1 rounded" value={q.difficulty || "medium"} onChange={(e)=>setField("difficulty", e.target.value)}>
//           <option>easy</option><option>medium</option><option>hard</option>
//         </select>
//       </div>

//       <textarea className="w-full border p-2 rounded mb-2" rows={3} value={q.text} onChange={(e)=>setField("text", e.target.value)} />

//       {q.type === "mcq" && (
//         <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-2">
//           {(q.options || ["", "", "", ""]).map((op, idx) => (
//             <input key={idx} className="border p-1 rounded" value={op || ""} onChange={(e)=>{
//               const copy = [...(q.options || ["", "", "", ""])];
//               copy[idx] = e.target.value;
//               setField("options", copy);
//             }} placeholder={`Option ${idx+1}`} />
//           ))}
//           <input className="border p-1 rounded col-span-full" placeholder="Answer (e.g., A or exact option)" value={q.answer||""} onChange={(e)=>setField("answer", e.target.value)} />
//         </div>
//       )}

//       <div className="flex justify-end">
//         <button onClick={onRemove} className="text-rose-600 text-sm">Remove</button>
//       </div>
//     </div>
//   );
// }



import React from "react";

export default function QuestionCard({ q, onChange, onRemove }) {
  const setField = (k, v) => onChange?.({ ...q, [k]: v });

  return (
    <div className="bg-gray-800/80 border border-gray-700 rounded-2xl p-5 shadow-lg backdrop-blur-sm hover:shadow-xl transition transform hover:scale-[1.01]">
      {/* Dropdowns */}
      <div className="flex gap-3 mb-3">
        <select
          className="bg-gray-900/70 border border-gray-600 text-gray-200 px-3 py-2 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none w-1/2"
          value={q.type}
          onChange={(e) => setField("type", e.target.value)}
        >
          <option value="mcq">MCQ</option>
          <option value="subjective">Subjective</option>
        </select>

        <select
          className="bg-gray-900/70 border border-gray-600 text-gray-200 px-3 py-2 rounded-xl focus:ring-2 focus:ring-purple-500 outline-none w-1/2"
          value={q.difficulty || "medium"}
          onChange={(e) => setField("difficulty", e.target.value)}
        >
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>
      </div>

      {/* Question Text */}
      <textarea
        className="w-full bg-gray-900/70 border border-gray-600 text-gray-200 px-3 py-2 rounded-xl mb-4 focus:ring-2 focus:ring-blue-400 outline-none"
        rows={3}
        value={q.text}
        onChange={(e) => setField("text", e.target.value)}
        placeholder="Enter your question here..."
      />

      {/* Options for MCQ */}
      {q.type === "mcq" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
          {(q.options || ["", "", "", ""]).map((op, idx) => (
            <input
              key={idx}
              className="bg-gray-900/70 border border-gray-600 text-gray-200 px-3 py-2 rounded-xl focus:ring-2 focus:ring-purple-400 outline-none"
              value={op || ""}
              onChange={(e) => {
                const copy = [...(q.options || ["", "", "", ""])];
                copy[idx] = e.target.value;
                setField("options", copy);
              }}
              placeholder={`Option ${idx + 1}`}
            />
          ))}

          {/* Answer */}
          <input
            className="bg-gray-900/70 border border-gray-600 text-gray-200 px-3 py-2 rounded-xl focus:ring-2 focus:ring-pink-400 outline-none col-span-full"
            placeholder="Answer (e.g., A or exact option)"
            value={q.answer || ""}
            onChange={(e) => setField("answer", e.target.value)}
          />
        </div>
      )}

      {/* Remove Button */}
      <div className="flex justify-end">
        <button
          onClick={onRemove}
          className="text-sm text-rose-400 hover:text-rose-300 hover:underline transition"
        >
           Remove
        </button>
      </div>
    </div>
  );
}
