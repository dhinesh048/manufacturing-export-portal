import mongoose from 'mongoose';

const userschema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['buyer', 'seller'], required: true },
}, { timestamps: true });

const User = mongoose.models.User || mongoose.model('User', userschema);
export default User;