
import express from 'express';
import cors from 'cors';
import db from './config/database.js';
import dotenv from 'dotenv';
import authRoute from './routes/authRoute.js';
import cardRoute from './routes/cardRoute.js';
import adminRoute from './routes/adminRoute.js';

dotenv.config();

const app = express();

app.use(
  cors({
    origin: (origin, callback) => {
      const configuredOrigins = (
        process.env.FRONTEND_URL ||
        process.env.FRONTEND_ORIGIN ||
        'http://localhost:3000'
      )
        .split(',')
        .map((value) => value.trim())
        .filter(Boolean);
      if (!origin || configuredOrigins.includes(origin)) {
        callback(null, true);
        return;
      }
      callback(new Error('Origin not allowed by CORS'));
    },
    credentials: true,
  })
);
app.use(express.json({ limit: '5mb' }));
app.use('/api/auth', authRoute);
app.use('/api', cardRoute);
app.use('/api/admin', adminRoute);

app.get('/', (req, res) => {
  res.json({ status: 'ok', service: 'CARDIFY API' });
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
