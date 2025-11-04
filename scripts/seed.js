import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from '../src/models/User.js';

dotenv.config();

async function run() {
  const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/faq1';
  await mongoose.connect(mongoUri);

  const username = process.env.SEED_USERNAME || 'demo';
  const password = process.env.SEED_PASSWORD || 'password123';
  const email = process.env.SEED_EMAIL || 'demo@example.com';

  const hashed = await bcrypt.hash(password, 10);
  const existing = await User.findOne({ username });
  if (existing) {
    existing.password = hashed;
    existing.email = email;
    await existing.save();
    console.log('Updated existing user:', username);
  } else {
    await User.create({ username, password: hashed, email });
    console.log('Created user:', username);
  }

  await mongoose.disconnect();
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});


