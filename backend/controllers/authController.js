const pool = require("../config/db");
const bcrypt = require("bcrypt");

exports.login = async (req, res) => {
  const { nip, password } = req.body;
  try {
    const [rows] = await pool.query("SELECT * FROM users WHERE nip = ?", [nip]);
    if (rows.length === 0) return res.status(401).json({ message: "NIP salah" });

    const user = rows[0];
    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) return res.status(401).json({ message: "Password salah" });

    res.json({ message: "Login sukses", user: { id: user.id, nama: user.nama, role: user.role } });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err });
  }
};

exports.register = async (req, res) => {
  const { nip, nama, password, role } = req.body;
  try {
    const [existing] = await pool.query("SELECT id FROM users WHERE nip = ?", [nip]);
    if (existing.length > 0) {
      return res.status(400).json({ message: "NIP sudah terdaftar" });
    }

    const hash = await bcrypt.hash(password, 10);

    await pool.query(
      "INSERT INTO users (nip, nama, password_hash, role) VALUES (?, ?, ?, ?)",
      [nip, nama, hash, role || "petugas"]
    );

    res.json({ message: "Registrasi berhasil" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err });
  }
};

exports.getUsers = async (req, res) => {
  try {
     console.log("API /api/auth/users dipanggil");
    const [rows] = await pool.query("SELECT id, nip, nama, role FROM users");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err });
  }
};


exports.getUserById = async (req, res) => {
  const [rows] = await pool.query("SELECT id, nip, nama, role FROM users WHERE id=?", [req.params.id]);
  if (rows.length === 0) return res.status(404).json({ message: "User tidak ditemukan" });
  res.json(rows[0]);
};

exports.updateUser = async (req, res) => {
  const { nama, role, password } = req.body;
  let query = "UPDATE users SET nama=?, role=? WHERE id=?";
  let params = [nama, role, req.params.id];

  if (password && password.trim() !== "") {
    const hash = await bcrypt.hash(password, 10);
    query = "UPDATE users SET nama=?, role=?, password_hash=? WHERE id=?";
    params = [nama, role, hash, req.params.id];
  }

  await pool.query(query, params);
  res.json({ message: "User berhasil diperbarui" });
};
