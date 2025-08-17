// services/aiPromptBuilder.js
export function buildGenerationPrompt({ topics = [], num_mcq = 5, num_subj = 3, difficulty = 'medium' }) {
  const topicsText = topics && topics.length ? `Topics: ${topics.join(', ')}.` : 'General questions across the subject.';
  return `
You are an exam paper generator. Produce exactly ${num_mcq} multiple-choice questions and ${num_subj} short subjective questions.
${topicsText}
Difficulty: ${difficulty}.

Output format strictly:
--- MCQ SECTION ---
Number the MCQs starting at 1. For each MCQ output:
1. Question text
A) Option A
B) Option B
C) Option C
D) Option D
[Answer: A]

Then output:
--- SUBJECTIVE SECTION ---
Number the subjective questions starting at 1 again.
Only output the questions, no commentary.
`;
}
