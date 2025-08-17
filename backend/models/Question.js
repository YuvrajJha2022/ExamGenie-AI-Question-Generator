// models/Question.js
import mongoose from 'mongoose';

const QuestionSchema = new mongoose.Schema({
  type: { type: String, enum: ['mcq','subjective'], required: true },
  text: { type: String, required: true },
  options: { type: [String], default: [] },
  answer: { type: String, default: '' },
  topic: { type: mongoose.Schema.Types.ObjectId, ref: 'Topic', default: null },
  source: { type: String, enum: ['manual','ai'], default: 'manual' },
  difficulty: { type: String, enum: ['easy','medium','hard'], default: 'medium' },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

export default mongoose.model('Question', QuestionSchema);
