
import express from 'express';
import db from './config/database.js';
import dotenv from 'dotenv';
import authRoute from './routes/authRoute.js';
import cardRoute from './routes/cardRoute.js';
import adminRoute from './routes/adminRoute.js';

dotenv.config();

const app = express();

app.use(express.json());
app.use('/api/auth', authRoute);
app.use('/api', cardRoute);
app.use('/api/admin', adminRoute);

app.get('/', (req, res) => {
    res.send('Welcome to CARDIFY API!');
});

app.listen(4000, () => {
    console.log('Server is running on http://localhost:4000');
});



// import express from 'express';
// import cors from 'cors';
// import db from './config/database.js';
// import dotenv from 'dotenv';
// import authRoute from './routes/authRoute.js';
// import cardRoute from './routes/cardRoute.js';
// import adminRoute from './routes/adminRoute.js';

// dotenv.config();

// const app = express();

// app.use(cors({
//   origin: 'http://localhost:3000',
//   credentials: true
// }));

// app.use(express.json());
// app.use('/api/auth', authRoute);
// app.use('/api', cardRoute);
// app.use('/api/admin', adminRoute);

// app.get('/', (req, res) => {
//   res.send('Welcome to CARDIFY API!');
// });

// app.listen(4000, () => {
//   console.log('Server is running on http://localhost:4000');
// });