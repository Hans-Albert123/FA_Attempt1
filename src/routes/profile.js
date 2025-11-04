import { Router } from 'express';
import User from '../models/User.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', requireAuth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('username email phone dob');
    if (!user) return res.status(404).json({ message: 'User not found' });
    return res.json(user);
  } catch (err) {
    return res.status(500).json({ message: 'Server error' });
  }
});

router.put('/', requireAuth, async (req, res) => {
  try {
    const { email, phone, dob } = req.body || {};

    const updates = {};
    if (typeof email === 'string') updates.email = email;
    if (typeof phone === 'string') updates.phone = phone;
    if (dob) updates.dob = dob;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $set: updates },
      { new: true, runValidators: true, fields: 'username email phone dob' }
    );
    if (!user) return res.status(404).json({ message: 'User not found' });
    return res.json({ message: 'Profile updated', user });
  } catch (err) {
    if (err?.errors) {
      return res.status(400).json({ message: 'Validation failed', details: err.errors });
    }
    return res.status(500).json({ message: 'Server error' });
  }
});

export default router;


