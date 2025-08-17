// controllers/questionController.js
import Question from '../models/Question.js';

/**
 * POST /api/questions
 * Accepts { questions: [ ... ] } OR single question object
 */
export const createQuestions = async (req, res) => {
  try {
    const payload = req.body;
    const items = Array.isArray(payload.questions)
      ? payload.questions
      : (payload && payload.type && payload.text) ? [payload] : [];

    if (!items || items.length === 0) {
      return res.status(400).json({ ok: false, message: 'No questions provided' });
    }

    const validDocs = [];
    const errors = [];

    items.forEach((q, idx) => {
      const type = (q.type || '').toString().trim().toLowerCase();
      const text = (q.text || '').toString().trim();

      if (!type || !text) {
        errors.push({ index: idx, reason: 'Missing type or text', item: q });
        return;
      }

      const doc = {
        type,
        text,
        options: Array.isArray(q.options) ? q.options.map(String) : [],
        answer: q.answer !== undefined ? String(q.answer) : '',
        topic: q.topic || null,
        source: q.source || 'manual',
        difficulty: q.difficulty || 'medium',
        createdBy: req.user ? req.user._id : undefined
      };
      validDocs.push(doc);
    });

    let saved = [];
    if (validDocs.length > 0) {
      saved = await Question.insertMany(validDocs);
    }

    return res.status(201).json({
      ok: true,
      message: 'Questions processed',
      savedCount: saved.length,
      savedIds: saved.map(s => s._id),
      errors
    });
  } catch (err) {
    console.error('createQuestions error:', err);
    return res.status(500).json({ ok: false, message: 'Server error', error: err.message });
  }
};

export const listQuestions = async (req, res) => {
  try {
    const filter = {};
    if (req.query.topic) filter.topic = req.query.topic;
    if (req.query.type) filter.type = req.query.type;
    const questions = await Question.find(filter).sort({ createdAt: -1 }).populate('topic', 'name');
    return res.json({ ok: true, questions });
  } catch (err) {
    console.error('listQuestions error:', err);
    return res.status(500).json({ ok: false, message: 'Server error' });
  }
};

export const updateQuestion = async (req, res) => {
  try {
    const q = await Question.findById(req.params.id);
    if (!q) return res.status(404).json({ ok: false, message: 'Question not found' });

    const fields = ['type','text','options','answer','topic','difficulty','source'];
    fields.forEach(f => {
      if (req.body[f] !== undefined) q[f] = req.body[f];
    });
    await q.save();
    return res.json({ ok: true, question: q });
  } catch (err) {
    console.error('updateQuestion error:', err);
    return res.status(500).json({ ok: false, message: 'Server error' });
  }
};

export const deleteQuestion = async (req, res) => {
  try {
    const q = await Question.findById(req.params.id);
    if (!q) return res.status(404).json({ ok: false, message: 'Question not found' });
    await q.remove();
    return res.json({ ok: true, message: 'Question deleted' });
  } catch (err) {
    console.error('deleteQuestion error:', err);
    return res.status(500).json({ ok: false, message: 'Server error' });
  }
};
