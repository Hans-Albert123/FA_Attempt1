import fs from 'fs';
import https from 'https';
import path from 'path';
import url from 'url';
import express from 'express';
import helmet from 'helmet';
import compression from 'compression';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

import authRouter from './src/routes/auth.js';
import profileRouter from './src/routes/profile.js';

dotenv.config();

const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Security & middleware
app.use(
  helmet({
    contentSecurityPolicy: {
      useDefaults: true,
      directives: {
        "default-src": ["'self'"],
        "script-src": ["'self'"],
        "style-src": ["'self'", 'https://cdn.jsdelivr.net'],
        "font-src": ["'self'", 'https://fonts.gstatic.com', 'data:'],
        "img-src": ["'self'", 'data:'],
        "connect-src": ["'self'", 'https://cdn.jsdelivr.net'],
        "object-src": ["'none'"],
        "base-uri": ["'self'"],
        "frame-ancestors": ["'self'"],
        "upgrade-insecure-requests": []
      }
    }
  })
);
app.use(compression());
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(morgan('dev'));

// Static frontend
app.use(express.static(path.join(__dirname, 'public')));

// API routes
app.use('/api/auth', authRouter);
app.use('/api/profile', profileRouter);

// Fallback to login page
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

// MongoDB connection
const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/faq1';
mongoose.set('strictQuery', true);
mongoose
  .connect(mongoUri)
  .then(() => {
    const port = Number(process.env.PORT || 3000);

    const keyPath = process.env.HTTPS_KEY_PATH;
    const certPath = process.env.HTTPS_CERT_PATH;

    if (keyPath && certPath && fs.existsSync(keyPath) && fs.existsSync(certPath)) {
      const credentials = { key: fs.readFileSync(keyPath), cert: fs.readFileSync(certPath) };
      https.createServer(credentials, app).listen(port, () => {
        console.log(`HTTPS server running on https://localhost:${port}`);
      });
    } else {
      app.listen(port, () => {
        console.log(`HTTP server running on http://localhost:${port}`);
      });
    }
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB:', err);
    process.exit(1);
  });


