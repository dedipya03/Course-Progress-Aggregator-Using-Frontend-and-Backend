const express = require('express');
const Course = require('../models/Course');
const auth = require('../middleware/auth');

const router = express.Router();

// GET /api/courses   -> list for logged-in user
router.get('/', auth, async (req, res) => {
  try {
    const list = await Course.find({ userId: req.user.id }).sort({ updatedAt: -1 });
    res.json({ ok: true, courses: list });
  } catch (err) {
    console.error('List courses err', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/courses  -> add or update existing (same name+link or same name)
router.post('/', auth, async (req, res) => {
  try {
    const userId = req.user.id;
    const { platform = 'manual', name, link = '', progress = 0, durationHours = 0, externalCourseId = null } = req.body;
    if (!name || !name.trim()) return res.status(400).json({ error: 'Course name required' });

    const nameNorm = name.trim();
    const linkNorm = (link || '').trim();

    // Find existing by name+link if link exists else by name
    const query = linkNorm ? { userId, name: nameNorm, link: linkNorm } : { userId, name: nameNorm };
    let course = await Course.findOne(query);

    if (course) {
      course.progress = typeof progress === 'number' ? progress : course.progress;
      course.durationHours = typeof durationHours === 'number' ? durationHours : course.durationHours;
      course.platform = platform || course.platform;
      course.link = linkNorm || course.link;
      course.externalCourseId = externalCourseId || course.externalCourseId;
      await course.save();
      return res.json({ ok: true, message: 'Course updated', course });
    }

    course = new Course({
      userId,
      platform,
      name: nameNorm,
      link: linkNorm,
      progress: typeof progress === 'number' ? progress : 0,
      durationHours: typeof durationHours === 'number' ? durationHours : 0,
      externalCourseId
    });
    await course.save();
    res.status(201).json({ ok: true, message: 'Course created', course });
  } catch (err) {
    console.error('Create course err', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// PUT /api/courses/:id  -> update by id (user must own)
router.put('/:id', auth, async (req, res) => {
  try {
    const userId = req.user.id;
    const updates = req.body || {};
    const course = await Course.findOneAndUpdate({ _id: req.params.id, userId }, updates, { new: true });
    if (!course) return res.status(404).json({ error: 'Not found' });
    res.json({ ok: true, course });
  } catch (err) {
    console.error('Update course err', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// DELETE /api/courses/:id
router.delete('/:id', auth, async (req, res) => {
  try {
    const userId = req.user.id;
    const r = await Course.findOneAndDelete({ _id: req.params.id, userId });
    if (!r) return res.status(404).json({ error: 'Not found' });
    res.json({ ok: true, message: 'Deleted' });
  } catch (err) {
    console.error('Delete course err', err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
