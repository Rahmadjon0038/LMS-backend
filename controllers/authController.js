const User = require('../models/authModels');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Register
const register = async (req, res) => {
  try {
    const { firstname, lastname, email, password, role } = req.body;

    const existingUser = await User.findByEmail(email);
    if (existingUser) return res.status(400).json({ message: "Email allaqachon ishlatilgan ❌" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await User.create(firstname, lastname, email, hashedPassword, role);

    res.status(201).json({ message: "Ro‘yxatdan muvaffaqiyatli o‘tildi ✅", user: newUser });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Serverda xatolik yuz berdi ❌" });
  }
};

// Login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findByEmail(email);
    if (!user) return res.status(400).json({ message: "Email yoki parol noto‘g‘ri ❌" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Email yoki parol noto‘g‘ri ❌" });

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET || 'secretkey',
      { expiresIn: '1d' }
    );

    res.status(200).json({
      message: "Tizimga muvaffaqiyatli kirdingiz ✅",
      token,
      role: user.role // shu yerda role qaytadi
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Serverda xatolik yuz berdi ❌" });
  }
};

// getMe
const getMe = async (req, res) => {
  try {
    const user = await User.getById(req.user.id);
    if (!user) return res.status(404).json({ message: "User topilmadi ❌" });

    res.status(200).json({ user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Serverda xatolik yuz berdi ❌" });
  }
};

const getAllUsers = async (req, res) => {
  try {
    // role check: admin yoki teacher
    if (req.user.role !== 'admin' && req.user.role !== 'teacher') 
      return res.status(403).json({ message: "Sizda ruxsat yo‘q ❌" });

    const users = await User.getAll(); // modeldagi getAll funksiyasi
    res.status(200).json({ users });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Serverda xatolik yuz berdi ❌" });
  }
};

module.exports = { register, login, getMe, getAllUsers };
