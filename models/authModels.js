const pool = require('../config/db'); // MariaDB pool ulanishi

// Users jadvalini yaratish
const usersTable = async () => {
  const sql = `
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      firstname VARCHAR(255) NOT NULL,
      lastname VARCHAR(255) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL,
      role VARCHAR(50) DEFAULT 'user'
    )
  `;
  try {
    await pool.query(sql);
    console.log("Users jadvali yaratildi ✅");
  } catch (err) {
    console.error("Users jadvali yaratilmadi ❌:", err.message);
  }
};

const User = {
  // Register (yangi user qo‘shish)
  create: async (firstname, lastname, email, password, role) => {
    try {
      const [result] = await pool.query(
        `INSERT INTO users (firstname, lastname, email, password, role) VALUES (?, ?, ?, ?, ?)`,
        [firstname, lastname, email, password, role || 'user']
      );
      return { id: result.insertId, firstname, lastname, email, role: role || 'user' };
    } catch (err) {
      throw err;
    }
  },

  getAll: async () => {
    try {
      const [rows] = await pool.query(`
      SELECT id, firstname, lastname, email, role
      FROM users
    `);
      return rows;
    } catch (err) {
      throw err;
    }
  },

  // Login (email orqali userni topish)
  findByEmail: async (email) => {
    try {
      const [rows] = await pool.query(`SELECT * FROM users WHERE email = ?`, [email]);
      return rows[0]; // email yagona bo‘lgani uchun faqat bitta user qaytadi
    } catch (err) {
      throw err;
    }
  },

  // ID bo‘yicha user olish
  getById: async (id) => {
    try {
      const [rows] = await pool.query(
        `SELECT id, firstname, lastname, email, role FROM users WHERE id = ?`,
        [id]
      );
      return rows[0];
    } catch (err) {
      throw err;
    }
  },
};

// Jadvalni yaratish
usersTable();

module.exports = User;
