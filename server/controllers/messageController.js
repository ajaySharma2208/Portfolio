import ContactMessage from '../models/ContactMessage.js';

export const createMessage = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body || {};
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ message: 'All contact fields are required' });
    }

    const created = await ContactMessage.create({
      name: String(name).trim(),
      email: String(email).trim(),
      subject: String(subject).trim(),
      message: String(message).trim(),
    });

    return res.status(201).json(created);
  } catch (err) {
    return next(err);
  }
};

export const getMessages = async (_req, res, next) => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 });
    return res.json(messages);
  } catch (err) {
    return next(err);
  }
};

export const toggleMessageRead = async (req, res, next) => {
  try {
    const msg = await ContactMessage.findById(req.params.id);
    if (!msg) {
      return res.status(404).json({ message: 'Message not found' });
    }
    msg.read = req.body?.read !== undefined ? Boolean(req.body.read) : !msg.read;
    await msg.save();
    return res.json(msg);
  } catch (err) {
    return next(err);
  }
};

export const deleteMessage = async (req, res, next) => {
  try {
    const deleted = await ContactMessage.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Message not found' });
    }
    return res.json({ message: 'Message deleted', id: req.params.id });
  } catch (err) {
    return next(err);
  }
};
