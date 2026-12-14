import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const adminUserSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    passwordHash: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

adminUserSchema.methods.matchPassword = function (plainPassword) {
  return bcrypt.compare(plainPassword, this.passwordHash);
};

const AdminUser = mongoose.model('AdminUser', adminUserSchema);
export default AdminUser;
