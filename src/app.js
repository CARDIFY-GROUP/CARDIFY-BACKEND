
import express from 'express';
import cors from 'cors';
import db, { verifyDatabaseConnection } from './config/database.js';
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
  db.query('SELECT 1')
    .then(() => res.status(200).json({ status: 'ok', service: 'CARDIFY API' }))
    .catch(() =>
      res.status(503).json({ status: 'error', service: 'CARDIFY API' })
    );
});

const PORT = process.env.PORT || 4000;

let databaseReady = false;
try {
  await verifyDatabaseConnection();
  databaseReady = true;
} catch (error) {
  console.error('Database connection failed:', error.message);
  process.exitCode = 1;
}

if (databaseReady) {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}
