import pool from '../config/database.js';

const adminModel = {
  async findAllUsers() {
    const [rows] = await pool.query(
      'SELECT id, name, email, role, created_at FROM `user` ORDER BY id DESC'
    );
    return rows;
  },
};

export default adminModel;
