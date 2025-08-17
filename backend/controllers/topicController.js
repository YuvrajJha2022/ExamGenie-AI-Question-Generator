// controllers/topicController.js
import Topic from '../models/Topic.js';

export const listTopics = async (req, res) => {
  try {
    const topics = await Topic.find().sort({ createdAt: -1 });
    res.json({ ok: true, topics });
  } catch (err) {
    console.error('listTopics error:', err);
    res.status(500).json({ ok: false, message: 'Server error' });
  }
};

export const createTopic = async (req, res) => {
  try {
    const { name, description } = req.body;
    if (!name) return res.status(400).json({ ok: false, message: 'Name required' });

    const exists = await Topic.findOne({ name });
    if (exists) return res.status(400).json({ ok: false, message: 'Topic already exists' });

    const topic = await Topic.create({ name, description, createdBy: req.user?._id });
    res.json({ ok: true, topic });
  } catch (err) {
    console.error('createTopic error:', err);
    res.status(500).json({ ok: false, message: 'Server error' });
  }
};

export const updateTopic = async (req, res) => {
  try {
    const topic = await Topic.findById(req.params.id);
    if (!topic) return res.status(404).json({ ok: false, message: 'Topic not found' });
    topic.name = req.body.name ?? topic.name;
    topic.description = req.body.description ?? topic.description;
    await topic.save();
    res.json({ ok: true, topic });
  } catch (err) {
    console.error('updateTopic error:', err);
    res.status(500).json({ ok: false, message: 'Server error' });
  }
};

export const deleteTopic = async (req, res) => {
  try {
    const topic = await Topic.findById(req.params.id);
    if (!topic) return res.status(404).json({ ok: false, message: 'Topic not found' });
    await topic.remove();
    res.json({ ok: true, message: 'Topic deleted' });
  } catch (err) {
    console.error('deleteTopic error:', err);
    res.status(500).json({ ok: false, message: 'Server error' });
  }
};
