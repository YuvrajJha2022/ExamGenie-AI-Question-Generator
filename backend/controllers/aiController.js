// controllers/aiController.js
import fetch from 'node-fetch';
import { buildGenerationPrompt } from '../services/aiPromptBuilder.js';

/**
 * POST /api/ai/generate
 * Body: { topics: [], num_mcq, num_subj, difficulty }
 * Protected route (requires token)
 */
export const generateQuestions = async (req, res) => {
  try {
    const { topics = [], num_mcq = 5, num_subj = 3, difficulty = 'medium' } = req.body;

    const prompt = buildGenerationPrompt({ topics, num_mcq, num_subj, difficulty });
    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) return res.status(500).json({ ok: false, message: 'OpenRouter API key missing' });

    const url = process.env.OPENROUTER_URL || 'https://openrouter.ai/api/v1/chat/completions';
    const model = process.env.OPENROUTER_MODEL || 'moonshotai/kimi-k2:freedeepseek/deepseek-chat-v3-0324:free';

    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        model,
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 1500,
        temperature: 0.2
      })
    });

    const data = await response.json();
    const content = data?.choices?.[0]?.message?.content ?? data?.output ?? '';

    if (!content) {
      console.error('OpenRouter returned unexpected:', data);
      return res.status(500).json({ ok: false, message: 'Empty response from OpenRouter', raw: data });
    }

    const parsed = parseOpenRouterOutput(content);
    return res.json({ ok: true, raw: content, questions: parsed });
  } catch (err) {
    console.error('generateQuestions error:', err);
    res.status(500).json({ ok: false, message: 'AI generation failed', error: err.message });
  }
};

// parser (stable for our prompt layout)
function parseOpenRouterOutput(text) {
  const result = [];
  const parts = text.split(/---\s*SUBJECTIVE\s*SECTION\s*---/i);
  const mcqPart = parts[0] || '';
  const subjPart = parts[1] || '';

  // MCQs
  const mcqItems = mcqPart.split(/\n(?=\d+\.)/).map(s => s.trim()).filter(Boolean);
  for (const item of mcqItems) {
    const m = item.match(/^\d+\.\s*([\s\S]*)$/);
    if (!m) continue;
    const block = m[1].trim();

    // options match
    const optsMatch = block.match(/A\)\s*([\s\S]*?)\nB\)\s*([\s\S]*?)\nC\)\s*([\s\S]*?)\nD\)\s*([\s\S]*?)(?:\n|$)/i);
    let options = [];
    if (optsMatch) {
      options = [optsMatch[1], optsMatch[2], optsMatch[3], optsMatch[4]].map(s => s.replace(/\n/g, ' ').trim());
    } else {
      // fallback: find lines starting with A) B) C) D)
      const lines = block.split(/\n/).filter(Boolean);
      const optLines = lines.filter(l => /^[A-D]\)/i.test(l));
      options = optLines.map(l => l.replace(/^[A-D]\)\s*/i, '').trim());
    }

    // question text is before A)
    const qText = block.split(/A\)/i)[0].trim().replace(/\n/g, ' ').trim();

    // answer detection
    const ansMatch = block.match(/\[Answer:\s*([A-D])\]/i);
    const answerLetter = ansMatch ? ansMatch[1].toUpperCase() : '';
    const answer = answerLetter ? ( { A:0,B:1,C:2,D:3 }[answerLetter] !== undefined ? options[{ A:0,B:1,C:2,D:3 }[answerLetter]] : answerLetter ) : '';

    result.push({ type: 'mcq', text: qText, options, answer });
  }

  // Subjective
  const subjItems = subjPart.split(/\n(?=\d+\.)/).map(s => s.trim()).filter(Boolean);
  for (const item of subjItems) {
    const m = item.match(/^\d+\.\s*(.*)$/s);
    if (!m) continue;
    const q = m[1].trim().replace(/\n+/g, ' ');
    result.push({ type: 'subjective', text: q });
  }

  return result;
}
