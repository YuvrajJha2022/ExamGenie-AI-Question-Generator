// import React, { useState } from "react";
// import { sendEmail } from "../services/emailService";
// import { useQ } from "../context/QuestionContext";

// export default function Export() {
//   const { generated, selected, paperConfig } = useQ();
//   const [to, setTo] = useState("");
//   const [subject, setSubject] = useState("Your Question Paper");
//   const [sending, setSending] = useState(false);

//   const questions = (selected && selected.length) ? selected : generated;

//   const submit = async (e) => {
//     e.preventDefault();
//     if (!to) return alert("Enter recipient email");
//     setSending(true);
//     try {
//       const payload = { to, subject, questions, paperConfig };
//       const { data } = await sendEmail(payload);
//       if (!data?.ok) throw new Error(data?.message || "Email failed");
//       alert("Email sent");
//     } catch (err) {
//       alert(err.message || "Send failed");
//     } finally {
//       setSending(false);
//     }
//   };

//   return (
//     <div className="bg-white p-4 rounded shadow max-w-lg">
//       <h3 className="font-semibold mb-3">Export & Email</h3>
//       <form onSubmit={submit} className="space-y-3">
//         <input value={to} onChange={(e)=>setTo(e.target.value)} placeholder="Recipient email" className="w-full border p-2 rounded" />
//         <input value={subject} onChange={(e)=>setSubject(e.target.value)} placeholder="Subject" className="w-full border p-2 rounded" />
//         <button disabled={sending} className="w-full bg-indigo-600 text-white p-2 rounded">{sending ? "Sending..." : "Send Email"}</button>
//       </form>
//       <p className="text-sm text-slate-500 mt-3">Backend will build paper HTML & send it using configured SMTP.</p>
//     </div>
//   );
// }



// import React, { useState } from "react";
// import { sendEmail } from "../services/emailService";
// import { useQ } from "../context/QuestionContext";
// import { motion } from "framer-motion";

// export default function Export() {
//   const { generated, selected, paperConfig } = useQ();
//   const [to, setTo] = useState("");
//   const [subject, setSubject] = useState("Your Question Paper");
//   const [sending, setSending] = useState(false);

//   const questions = selected && selected.length ? selected : generated;

//   const submit = async (e) => {
//     e.preventDefault();
//     if (!to) return alert("Enter recipient email");
//     setSending(true);
//     try {
//       const payload = { to, subject, questions, paperConfig };
//       const { data } = await sendEmail(payload);
//       if (!data?.ok) throw new Error(data?.message || "Email failed");
//       alert("Email sent");
//     } catch (err) {
//       alert(err.message || "Send failed");
//     } finally {
//       setSending(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black text-gray-100 px-6 py-16">
//       <motion.div
//         initial={{ opacity: 0, y: 40 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//         className="bg-gray-900/70 shadow-2xl rounded-3xl p-10 max-w-lg w-full backdrop-blur-lg border border-gray-800"
//       >
//         <h3 className="text-2xl font-bold mb-6 text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
//           📤 Export & Email
//         </h3>

//         <form onSubmit={submit} className="space-y-5">
//           <div>
//             <input
//               value={to}
//               onChange={(e) => setTo(e.target.value)}
//               placeholder="Recipient email"
//               className="w-full px-4 py-3 rounded-xl bg-gray-800/80 border border-gray-700 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
//             />
//           </div>

//           <div>
//             <input
//               value={subject}
//               onChange={(e) => setSubject(e.target.value)}
//               placeholder="Subject"
//               className="w-full px-4 py-3 rounded-xl bg-gray-800/80 border border-gray-700 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
//             />
//           </div>

//           <button
//             disabled={sending}
//             className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:opacity-90 transition disabled:opacity-50"
//           >
//             {sending ? "Sending..." : "Send Email"}
//           </button>
//         </form>

//         <p className="text-sm text-gray-400 mt-6 text-center">
//           Backend will build the paper HTML & send it using configured SMTP.
//         </p>
//       </motion.div>
//     </div>
//   );
// }




// import React, { useState } from "react";
// import { sendEmail } from "../services/emailService";
// import { useQ } from "../context/QuestionContext";
// import { motion } from "framer-motion";
// import jsPDF from "jspdf";

// export default function Export() {
//   const { generated, selected, paperConfig } = useQ();
//   const [to, setTo] = useState("");
//   const [subject, setSubject] = useState("Your Question Paper");
//   const [sending, setSending] = useState(false);

//   const questions = selected && selected.length ? selected : generated;

//   // ---- PDF Export ----
//   const exportPDF = () => {
//     if (!questions.length) return alert("No questions to export.");

//     const doc = new jsPDF();
//     const today = new Date().toLocaleDateString();
//     let y = 20;

//     // Header
//     doc.setFontSize(18);
//     doc.setFont(undefined, "bold");
//     doc.text("INSTITUTE NAME / SCHOOL NAME", 105, y, { align: "center" });
//     y += 8;

//     doc.setFontSize(16);
//     doc.text("QUESTION PAPER", 105, y, { align: "center" });
//     y += 10;

//     doc.setFontSize(11);
//     doc.setFont(undefined, "normal");
//     doc.text(`Subject: ${paperConfig?.subject || "________"}`, 15, y);
//     y += 6;
//     doc.text(`Date: ${today}`, 15, y);
//     doc.text(
//       `Max Marks: ${questions.reduce(
//         (sum, q) => sum + (q.type === "long" ? 15 : 5),
//         0
//       )}`,
//       150,
//       y
//     );
//     y += 6;
//     doc.text(`Total Questions: ${questions.length}`, 15, y);
//     doc.text(`Duration: ${paperConfig?.duration || "3 Hours"}`, 150, y);
//     y += 10;

//     // Instructions
//     doc.setFont(undefined, "bold");
//     doc.text("Instructions:", 15, y);
//     y += 6;
//     doc.setFont(undefined, "normal");
//     const instructions = [
//       "1. Answer all questions.",
//       "2. Write clearly and legibly.",
//       "3. Use the space provided after each question.",
//       "4. Short answer questions: 2–3 sentences.",
//       "5. Long answer questions: Write in detail.",
//     ];
//     instructions.forEach((instr) => {
//       doc.text(instr, 20, y);
//       y += 6;
//     });

//     y += 6;

//     // Questions
//     questions.forEach((q, idx) => {
//       const points = q.type === "long" ? 15 : 5;
//       const label = `${idx + 1}. [${points} marks] [${
//         q.difficulty?.toUpperCase() || "—"
//       }]`;

//       if (y > 270) {
//         doc.addPage();
//         y = 20;
//       }

//       doc.setFont(undefined, "bold");
//       doc.text(label, 15, y);
//       y += 6;

//       doc.setFont(undefined, "normal");
//       doc.text(q.question || q.text, 15, y);
//       y += 6;

//       doc.setFontSize(9);
//       doc.setTextColor(100);
//       doc.text(
//         `Topic: ${q.topic || "—"} | Type: ${q.type?.toUpperCase() || "—"}`,
//         15,
//         y
//       );
//       doc.setTextColor(0);
//       doc.setFontSize(11);
//       y += 6;

//       const lines = q.type === "long" ? 8 : 4;
//       for (let i = 0; i < lines; i++) {
//         doc.line(15, y, 195, y);
//         y += 6;
//         if (y > 280) {
//           doc.addPage();
//           y = 20;
//         }
//       }

//       y += 4;
//     });

//     doc.save("question-paper.pdf");
//   };

//   // ---- Email Submit ----
//   const submit = async (e) => {
//     e.preventDefault();
//     if (!to) return alert("Enter recipient email");
//     setSending(true);
//     try {
//       const payload = { to, subject, questions, paperConfig };
//       const { data } = await sendEmail(payload);
//       if (!data?.ok) throw new Error(data?.message || "Email failed");
//       alert("Email sent");
//     } catch (err) {
//       alert(err.message || "Send failed");
//     } finally {
//       setSending(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black text-gray-100 px-6 py-16">
//       <motion.div
//         initial={{ opacity: 0, y: 40 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//         className="bg-gray-900/70 shadow-2xl rounded-3xl p-10 max-w-lg w-full backdrop-blur-lg border border-gray-800"
//       >
//         <h3 className="text-2xl font-bold mb-6 text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
//           📤 Export Options
//         </h3>

//         {questions.length === 0 ? (
//           <p className="text-gray-400 text-center">No questions to export.</p>
//         ) : (
//           <>
//             <button
//               onClick={exportPDF}
//               className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:opacity-90 transition mb-6"
//             >
//               ⬇️ Download as PDF
//             </button>

//             <form onSubmit={submit} className="space-y-5">
//               <div>
//                 <input
//                   value={to}
//                   onChange={(e) => setTo(e.target.value)}
//                   placeholder="Recipient email"
//                   className="w-full px-4 py-3 rounded-xl bg-gray-800/80 border border-gray-700 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>

//               <div>
//                 <input
//                   value={subject}
//                   onChange={(e) => setSubject(e.target.value)}
//                   placeholder="Subject"
//                   className="w-full px-4 py-3 rounded-xl bg-gray-800/80 border border-gray-700 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
//                 />
//               </div>

//               <button
//                 disabled={sending}
//                 className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:opacity-90 transition disabled:opacity-50"
//               >
//                 {sending ? "Sending..." : "Send Email"}
//               </button>
//             </form>
//           </>
//         )}

//         <p className="text-sm text-gray-400 mt-6 text-center">
//           You can download the paper as PDF or email it directly.  
//           Backend will format email using configured SMTP.
//         </p>
//       </motion.div>
//     </div>
//   );
// }




// import React, { useState } from "react";
// import { sendEmail } from "../services/emailService";
// import { useQ } from "../context/QuestionContext";
// import { motion, AnimatePresence } from "framer-motion";
// import jsPDF from "jspdf";

// export default function Export() {
//   const { generated, selected, paperConfig } = useQ();
//   const [to, setTo] = useState("");
//   const [subject, setSubject] = useState("Your Question Paper");
//   const [sending, setSending] = useState(false);
//   const [preview, setPreview] = useState(false);

//   const questions = selected && selected.length ? selected : generated;

//   // ---- PDF Export ----
//   const exportPDF = () => {
//     if (!questions.length) return alert("No questions to export.");

//     const doc = new jsPDF();
//     const today = new Date().toLocaleDateString();
//     let y = 20;

//     // Header
//     doc.setFontSize(18);
//     doc.setFont(undefined, "bold");
//     doc.text("INSTITUTE NAME / SCHOOL NAME", 105, y, { align: "center" });
//     y += 8;

//     doc.setFontSize(16);
//     doc.text("QUESTION PAPER", 105, y, { align: "center" });
//     y += 10;

//     doc.setFontSize(11);
//     doc.setFont(undefined, "normal");
//     doc.text(`Subject: ${paperConfig?.subject || "________"}`, 15, y);
//     y += 6;
//     doc.text(`Date: ${today}`, 15, y);
//     doc.text(
//       `Max Marks: ${questions.reduce(
//         (sum, q) =>
//           sum +
//           (q.type === "long" ? 15 : q.type === "mcq" ? 1 : 5),
//         0
//       )}`,
//       150,
//       y
//     );
//     y += 6;
//     doc.text(`Total Questions: ${questions.length}`, 15, y);
//     doc.text(`Duration: ${paperConfig?.duration || "3 Hours"}`, 150, y);
//     y += 10;

//     // Instructions
//     doc.setFont(undefined, "bold");
//     doc.text("Instructions:", 15, y);
//     y += 6;
//     doc.setFont(undefined, "normal");
//     const instructions = [
//       "1. Answer all questions.",
//       "2. Write clearly and legibly.",
//       "3. Use the space provided after each question.",
//       "4. Short answer questions: 2–3 sentences.",
//       "5. Long answer questions: Write in detail.",
//       "6. For MCQs, choose the correct option (A/B/C/D).",
//     ];
//     instructions.forEach((instr) => {
//       doc.text(instr, 20, y);
//       y += 6;
//     });

//     y += 6;

//     // Questions
//     questions.forEach((q, idx) => {
//       const points =
//         q.type === "long" ? 15 : q.type === "mcq" ? 1 : 5;
//       const label = `${idx + 1}. [${points} marks] [${
//         q.difficulty?.toUpperCase() || "—"
//       }]`;

//       if (y > 270) {
//         doc.addPage();
//         y = 20;
//       }

//       doc.setFont(undefined, "bold");
//       doc.text(label, 15, y);
//       y += 6;

//       doc.setFont(undefined, "normal");
//       doc.text(q.question || q.text, 15, y);
//       y += 6;

//       if (q.type === "mcq" && q.options?.length) {
//         q.options.forEach((opt, i) => {
//           doc.text(
//             `${String.fromCharCode(65 + i)}. ${opt}`,
//             20,
//             y
//           );
//           y += 6;
//         });
//       } else {
//         // Short/Long answers -> answer lines
//         const lines = q.type === "long" ? 8 : 4;
//         for (let i = 0; i < lines; i++) {
//           doc.line(15, y, 195, y);
//           y += 6;
//           if (y > 280) {
//             doc.addPage();
//             y = 20;
//           }
//         }
//       }

//       doc.setFontSize(9);
//       doc.setTextColor(100);
//       doc.text(
//         `Topic: ${q.topic || "—"} | Type: ${q.type?.toUpperCase() || "—"}`,
//         15,
//         y
//       );
//       doc.setTextColor(0);
//       doc.setFontSize(11);
//       y += 10;
//     });

//     doc.save("question-paper.pdf");
//   };

//   // ---- Email Submit ----
//   const submit = async (e) => {
//     e.preventDefault();
//     if (!to) return alert("Enter recipient email");
//     setSending(true);
//     try {
//       const payload = { to, subject, questions, paperConfig };
//       const { data } = await sendEmail(payload);
//       if (!data?.ok) throw new Error(data?.message || "Email failed");
//       alert("Email sent");
//     } catch (err) {
//       alert(err.message || "Send failed");
//     } finally {
//       setSending(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black text-gray-100 px-6 py-16">
//       <motion.div
//         initial={{ opacity: 0, y: 40 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//         className="bg-gray-900/70 shadow-2xl rounded-3xl p-10 max-w-lg w-full backdrop-blur-lg border border-gray-800"
//       >
//         <h3 className="text-2xl font-bold mb-6 text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
//            Export Options
//         </h3>

//         {questions.length === 0 ? (
//           <p className="text-gray-400 text-center">No questions to export.</p>
//         ) : (
//           <>
//             {/* Buttons */}
//             <div className="space-y-4">
//               <button
//                 onClick={() => setPreview(true)}
//                 className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:opacity-90 transition"
//               >
//                  Preview Paper
//               </button>

//               <button
//                 onClick={exportPDF}
//                 className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:opacity-90 transition"
//               >
//                  Download as PDF
//               </button>
//             </div>

//             {/* Email Form */}
//             <form onSubmit={submit} className="space-y-5 mt-6">
//               <div>
//                 <input
//                   value={to}
//                   onChange={(e) => setTo(e.target.value)}
//                   placeholder="Recipient email"
//                   className="w-full px-4 py-3 rounded-xl bg-gray-800/80 border border-gray-700 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>

//               <div>
//                 <input
//                   value={subject}
//                   onChange={(e) => setSubject(e.target.value)}
//                   placeholder="Subject"
//                   className="w-full px-4 py-3 rounded-xl bg-gray-800/80 border border-gray-700 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
//                 />
//               </div>

//               <button
//                 disabled={sending}
//                 className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:opacity-90 transition disabled:opacity-50"
//               >
//                 {sending ? "Sending..." : "Send Email"}
//               </button>
//             </form>
//           </>
//         )}

//         <p className="text-sm text-gray-400 mt-6 text-center">
//           You can preview the paper, download as PDF, or email it directly.  
//           Backend will format email using configured SMTP.
//         </p>
//       </motion.div>

//       {/* Preview Modal */}
//       <AnimatePresence>
//         {preview && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
//           >
//             <motion.div
//               initial={{ scale: 0.9 }}
//               animate={{ scale: 1 }}
//               exit={{ scale: 0.9 }}
//               className="bg-white text-black max-w-3xl w-full rounded-2xl p-8 overflow-y-auto max-h-[90vh]"
//             >
//               <h2 className="text-xl font-bold text-center mb-2">
//                  Question Paper Preview
//               </h2>

//               <p className="text-center mb-4">
//                 Subject: {paperConfig?.subject || "________"} | Duration:{" "}
//                 {paperConfig?.duration || "3 Hours"}
//               </p>

//               <ol className="space-y-6">
//                 {questions.map((q, i) => (
//                   <li key={i}>
//                     <p className="font-semibold">
//                       {i + 1}. {q.question || q.text}{" "}
//                       <span className="text-gray-500">
//                         ({q.type?.toUpperCase()})
//                       </span>
//                     </p>
//                     {q.type === "mcq" && q.options?.length > 0 && (
//                       <ul className="list-disc ml-6 mt-2 space-y-1">
//                         {q.options.map((opt, j) => (
//                           <li key={j}>{opt}</li>
//                         ))}
//                       </ul>
//                     )}
//                   </li>
//                 ))}
//               </ol>

//               <button
//                 onClick={() => setPreview(false)}
//                 className="mt-6 w-full bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
//               >
//                 Close Preview
//               </button>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }




import React, { useState } from "react";
import { sendEmail } from "../services/emailService";
import { useQ } from "../context/QuestionContext";
import { motion, AnimatePresence } from "framer-motion";
import jsPDF from "jspdf";

export default function Export() {
  const { generated, selected, paperConfig } = useQ();
  const [to, setTo] = useState("");
  const [subject, setSubject] = useState("Your Question Paper");
  const [sending, setSending] = useState(false);
  const [preview, setPreview] = useState(false);

  const questions = selected && selected.length ? selected : generated;

  // ---- Group Questions by Type ----
  const groupedQuestions = [
    ...questions.filter((q) => q.type === "mcq"),
    ...questions.filter((q) => q.type === "short"),
    ...questions.filter((q) => q.type === "long"),
    ...questions.filter((q) => !["mcq", "short", "long"].includes(q.type)), // fallback others
  ];

  // ---- PDF Export ----
  const exportPDF = () => {
    if (!groupedQuestions.length) return alert("No questions to export.");

    const doc = new jsPDF();
    const today = new Date().toLocaleDateString();
    let y = 20;

    // Header
    doc.setFontSize(18);
    doc.setFont(undefined, "bold");
    doc.text("INSTITUTE NAME / SCHOOL NAME", 105, y, { align: "center" });
    y += 8;

    doc.setFontSize(16);
    doc.text("QUESTION PAPER", 105, y, { align: "center" });
    y += 10;

    doc.setFontSize(11);
    doc.setFont(undefined, "normal");
    doc.text(`Subject: ${paperConfig?.subject || "________"}`, 15, y);
    y += 6;
    doc.text(`Date: ${today}`, 15, y);
    doc.text(
      `Max Marks: ${groupedQuestions.reduce(
        (sum, q) =>
          sum + (q.type === "long" ? 15 : q.type === "mcq" ? 1 : 5),
        0
      )}`,
      150,
      y
    );
    y += 6;
    doc.text(`Total Questions: ${groupedQuestions.length}`, 15, y);
    doc.text(`Duration: ${paperConfig?.duration || "3 Hours"}`, 150, y);
    y += 10;

    // Instructions
    doc.setFont(undefined, "bold");
    doc.text("Instructions:", 15, y);
    y += 6;
    doc.setFont(undefined, "normal");
    const instructions = [
      "1. Answer all questions.",
      "2. Write clearly and legibly.",
      "3. Use the space provided after each question.",
      "4. Short answer questions: 2–3 sentences.",
      "5. Long answer questions: Write in detail.",
      "6. For MCQs, choose the correct option (A/B/C/D).",
    ];
    instructions.forEach((instr) => {
      doc.text(instr, 20, y);
      y += 6;
    });

    y += 6;

    // Questions
    groupedQuestions.forEach((q, idx) => {
      const points =
        q.type === "long" ? 15 : q.type === "mcq" ? 1 : 5;
      const label = `${idx + 1}. [${points} marks] [${
        q.difficulty?.toUpperCase() || "—"
      }]`;

      if (y > 270) {
        doc.addPage();
        y = 20;
      }

      doc.setFont(undefined, "bold");
      doc.text(label, 15, y);
      y += 6;

      doc.setFont(undefined, "normal");
      doc.text(q.question || q.text, 15, y);
      y += 6;

      if (q.type === "mcq" && q.options?.length) {
        q.options.forEach((opt, i) => {
          doc.text(`${String.fromCharCode(65 + i)}. ${opt}`, 20, y);
          y += 6;
        });
      } else {
        // Short/Long answers -> answer lines
        const lines = q.type === "long" ? 8 : 4;
        for (let i = 0; i < lines; i++) {
          doc.line(15, y, 195, y);
          y += 6;
          if (y > 280) {
            doc.addPage();
            y = 20;
          }
        }
      }

      doc.setFontSize(9);
      doc.setTextColor(100);
      doc.text(
        `Topic: ${q.topic || "—"} | Type: ${q.type?.toUpperCase() || "—"}`,
        15,
        y
      );
      doc.setTextColor(0);
      doc.setFontSize(11);
      y += 10;
    });

    doc.save("question-paper.pdf");
  };

  // ---- Email Submit ----
  const submit = async (e) => {
    e.preventDefault();
    if (!to) return alert("Enter recipient email");
    setSending(true);
    try {
      const payload = { to, subject, questions, paperConfig };
      const { data } = await sendEmail(payload);
      if (!data?.ok) throw new Error(data?.message || "Email failed");
      alert("Email sent");
    } catch (err) {
      alert(err.message || "Send failed");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black text-gray-100 px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-gray-900/70 shadow-2xl rounded-3xl p-10 max-w-lg w-full backdrop-blur-lg border border-gray-800"
      >
        <h3 className="text-2xl font-bold mb-6 text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          📤 Export Options
        </h3>

        {groupedQuestions.length === 0 ? (
          <p className="text-gray-400 text-center">No Questions To Export.</p>
        ) : (
          <>
            {/* Buttons */}
            <div className="space-y-4">
              <button
                onClick={() => setPreview(true)}
                className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:opacity-90 transition"
              >
                 Preview Paper
              </button>

              <button
                onClick={exportPDF}
                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:opacity-90 transition"
              >
                 Download As PDF
              </button>
            </div>

            {/* Email Form */}
            <form onSubmit={submit} className="space-y-5 mt-6">
              <div>
                <input
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  placeholder="Recipient Email"
                  className="w-full px-4 py-3 rounded-xl bg-gray-800/80 border border-gray-700 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <input
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Subject"
                  className="w-full px-4 py-3 rounded-xl bg-gray-800/80 border border-gray-700 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <button
                disabled={sending}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:opacity-90 transition disabled:opacity-50"
              >
                {sending ? "Sending..." : "Send Email"}
              </button>
            </form>
          </>
        )}

        <p className="text-sm text-gray-400 mt-6 text-center">
          You  Can  Preview  The  Paper,  Download  As  PDF,  Or  Email  It  Directly.  
          Backend  Will  Format  Email  Using  Configured  SMTP.
        </p>
      </motion.div>

      {/* Preview Modal */}
      <AnimatePresence>
        {preview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="bg-white text-black max-w-3xl w-full rounded-2xl p-8 overflow-y-auto max-h-[90vh]"
            >
              <h2 className="text-xl font-bold text-center mb-4">
                 Question Paper Preview
              </h2>

              <p className="text-center mb-4">
                Subject: {paperConfig?.subject || "________"} | Duration:{" "}
                {paperConfig?.duration || "3 Hours"}
              </p>

              <ol className="space-y-6">
                {groupedQuestions.map((q, i) => (
                  <li key={i}>
                    <p className="font-semibold">
                      {i + 1}. {q.question || q.text}{" "}
                      <span className="text-gray-500">
                        ({q.type?.toUpperCase()})
                      </span>
                    </p>
                    {q.type === "mcq" && q.options?.length > 0 && (
                      <ul className="list-disc ml-6 mt-2 space-y-1">
                        {q.options.map((opt, j) => (
                          <li key={j}>{opt}</li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ol>

              <button
                onClick={() => setPreview(false)}
                className="mt-6 w-full bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
              >
                Close Preview
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}





