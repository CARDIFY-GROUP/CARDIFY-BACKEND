import pool from '../config/database.js';

const authModel = {
  async findById(id) {
    const [rows] = await pool.query(
      'SELECT id, name, email FROM `user` WHERE id = ? LIMIT 1',
      [id]
    );
    return rows[0] || null;
  },

  async findByEmail(email) {
    const [rows] = await pool.query(
      'SELECT id, name, email, password, role FROM `user` WHERE email = ? LIMIT 1',
      [email]
    );
    return rows[0] || null;
  },

  async create({ name, email, password }) {
    const [result] = await pool.query(
      'INSERT INTO `user` (name, email, password) VALUES (?, ?, ?)',
      [name || null, email, password]
    );
    const [rows] = await pool.query(
      'SELECT id, name, email, role FROM `user` WHERE id = ? LIMIT 1',
      [result.insertId]
    );

    return {
      id: result.insertId,
      name: name || null,
      email,
      role: rows[0]?.role,
    };
  },
};

export default authModel;