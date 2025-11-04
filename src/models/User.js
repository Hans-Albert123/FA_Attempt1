import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true, trim: true, minlength: 3, maxlength: 64 },
    password: { type: String, required: true }, // hashed
    email: {
      type: String,
      trim: true,
      lowercase: true,
      validate: {
        validator: (v) => /^(?:[a-zA-Z0-9_'^&/+-])+(?:\.(?:[a-zA-Z0-9_'^&/+-])+)*@(?:(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,})$/.test(v),
        message: 'Invalid email format',
      },
    },
    phone: {
      type: String,
      validate: {
        validator: (v) => !v || /^\+?[0-9\-()\s]{7,20}$/.test(v),
        message: 'Invalid phone number',
      },
    },
    dob: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.model('User', UserSchema);


