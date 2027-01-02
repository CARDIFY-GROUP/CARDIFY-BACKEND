
import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    allowPublicKeyRetrieval:
      process.env.DB_ALLOW_PUBLIC_KEY_RETRIEVAL === 'true'
});

try {
    const connection = await db.getConnection();
    console.log('MySQL Connected Successfully!');
    connection.release();
} catch (error) {
    console.error('Database connection failed:', error.message);
}

export default db;
