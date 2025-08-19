import express from 'express';
import DiaryEntry from '../models/DiaryEntry.js';
import jwt from 'jsonwebtoken';

const router = express.Router();

function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: 'No token provided' });
  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, 'secretkey');
    req.userId = decoded.userId;
    next();
  } catch {
    res.status(401).json({ message: 'Invalid token' });
  }
}

router.get('/', authMiddleware, async (req, res) => {
  const entries = await DiaryEntry.find({ user: req.userId });
  res.json(entries);
});

router.post('/', authMiddleware, async (req, res) => {
  const { title, content } = req.body;
  const entry = new DiaryEntry({ user: req.userId, title, content });
  await entry.save();
  res.status(201).json(entry);
});

router.delete('/:id', authMiddleware, async (req, res) => {
  await DiaryEntry.deleteOne({ _id: req.params.id, user: req.userId });
  res.json({ message: 'Entry deleted' });
});

export default router;
