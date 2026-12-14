import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import AdminUser from '../models/AdminUser.js';

export const ensureDefaultAdmin = async () => {
  const count = await AdminUser.countDocuments();
  if (count === 0) {
    const username = process.env.ADMIN_USERNAME || 'ajay_sharma';
    const password = process.env.ADMIN_PASSWORD || 'Ajay@6232';
    const passwordHash = await bcrypt.hash(password, 10);
    await AdminUser.create({ username, passwordHash });
    console.log(`Seeded default admin user: ${username}`);
  }
};

const signToken = (admin) => {
  const secret = process.env.JWT_SECRET || 'ajay_portfolio_fallback_secret';
  return jwt.sign({ id: admin._id, username: admin.username }, secret, {
    expiresIn: '7d',
  });
};

export const loginAdmin = async (req, res, next) => {
  try {
    await ensureDefaultAdmin();
    const { username, password } = req.body || {};
    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password are required' });
    }

    const admin = await AdminUser.findOne({ username: username.trim() });
    if (!admin) {
      return res.status(401).json({ message: 'Invalid Username or Password' });
    }

    const isMatch = await admin.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid Username or Password' });
    }

    const token = signToken(admin);
    return res.json({ token, username: admin.username });
  } catch (err) {
    return next(err);
  }
};

export const getCurrentAdmin = (req, res) => {
  return res.json({ username: req.admin.username });
};

export const changeAdminPassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body || {};
    if (!currentPassword || !newPassword || newPassword.length < 6) {
      return res
        .status(400)
        .json({ message: 'New password must be at least 6 characters' });
    }

    const admin = await AdminUser.findById(req.admin.id);
    if (!admin) {
      return res.status(404).json({ message: 'Admin user not found' });
    }

    const isMatch = await admin.matchPassword(currentPassword);
    if (!isMatch) {
      return res.status(401).json({ message: 'Current password is incorrect' });
    }

    admin.passwordHash = await bcrypt.hash(newPassword, 10);
    await admin.save();

    return res.json({ message: 'Password updated successfully' });
  } catch (err) {
    return next(err);
  }
};
