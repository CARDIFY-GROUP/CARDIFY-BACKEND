
import express from 'express';
import db from './config/database.js';
import dotenv from 'dotenv';
import authRoute from './routes/authRoute.js';
import cardRoute from './routes/cardRoute.js';

dotenv.config();

const app = express();

app.use(express.json());
app.use('/api/auth', authRoute);
app.use('/api', cardRoute);

app.get('/', (req, res) => {
    res.send('Welcome to CARDIFY API!');
});

app.listen(4000, () => {
    console.log('Server is running on http://localhost:4000');
});



// import dotenv from 'dotenv';
// dotenv.config();

// import express from 'express';
// import cors from 'cors';
// import db from './config/database.js';
// import authRoute from './routes/authRoute.js';
// import cardRoute from './routes/cardRoute.js';

// const app = express();
// const PORT = process.env.PORT || 4000;

// app.use(cors());
// app.use(express.json());

// app.get('/', (req, res) => {
//   res.send('Welcome to CARDIFY API!');
// });

// app.use('/api/auth', authRoute);
// app.use('/api', cardRoute);

// app.listen(PORT, () => {
//   console.log(`Server is running on http://localhost:${PORT}`);
// });

// export default app;