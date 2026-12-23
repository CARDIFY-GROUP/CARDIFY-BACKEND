import pool from '../config/database.js';

const cardModel = {
  async findAll(userId) {
    const [rows] = await pool.query(
      'SELECT * FROM card WHERE user_id = ? ORDER BY id DESC',
      [userId]
    );
    return rows;
  },

  async findById(id, userId) {
    const [rows] = await pool.query(
      'SELECT * FROM card WHERE id = ? AND user_id = ? LIMIT 1',
      [id, userId]
    );
    return rows[0] || null;
  },

  async create(data) {
    const {
      user_id,
      template,
      fullname,
      job,
      company,
      email,
      phone_number,
      website,
      address,
      short_description,
      social_media_link,
      profile,
      qr_code,
    } = data;
    const [result] = await pool.query(
      `INSERT INTO card (
         user_id, template, fullname, job, company, email, phone_number,
         website, address, short_description, social_media_link,
         profile, qr_code
       )
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        user_id,
        template || null,
        fullname,
        job || null,
        company || null,
        email || null,
        phone_number || null,
        website || null,
        address || null,
        short_description || null,
        social_media_link || null,
        profile || null,
        qr_code || null,
      ]
    );
    return this.findById(result.insertId, user_id);
  },

  async update(id, data) {
    const {
      user_id,
      template,
      fullname,
      job,
      company,
      email,
      phone_number,
      website,
      address,
      short_description,
      social_media_link,
      profile,
      qr_code,
    } = data;
    const [result] = await pool.query(
      `UPDATE card
       SET user_id = ?, template = ?, fullname = ?, job = ?, company = ?, email = ?,
           phone_number = ?, website = ?, address = ?,
           short_description = ?, social_media_link = ?,
           profile = ?, qr_code = ?
       WHERE id = ? AND user_id = ?`,
      [
        user_id,
        template || null,
        fullname,
        job || null,
        company || null,
        email || null,
        phone_number || null,
        website || null,
        address || null,
        short_description || null,
        social_media_link || null,
        profile || null,
        qr_code || null,
        id,
        user_id,
      ]
    );
    if (result.affectedRows === 0) return null;
    return this.findById(id, user_id);
  },

  async remove(id, userId) {
    const [result] = await pool.query(
      'DELETE FROM card WHERE id = ? AND user_id = ?',
      [id, userId]
    );
    return result.affectedRows > 0;
  },
};

export default cardModel;