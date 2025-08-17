// export default function Loader({ label = "Loading..." }) {
//   return (
//     <div className="flex items-center gap-2">
//       <div className="w-4 h-4 border-2 rounded-full border-t-indigo-600 animate-spin" />
//       <div className="text-sm text-slate-600">{label}</div>
//     </div>
//   );
// }


import React from "react";

export default function Loader({ label = "Loading..." }) {
  return (
    <div className="flex items-center gap-3 bg-gray-900/70 px-4 py-2 rounded-xl shadow-lg border border-gray-700">
      {/* Spinner */}
      <div className="w-5 h-5 border-2 border-t-transparent border-blue-500 rounded-full animate-spin" />

      {/* Label */}
      <div className="text-sm font-medium text-gray-200">{label}</div>
    </div>
  );
}
