const pool = require("../config/db");

exports.getGedung = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM gedung");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err });
  }
};

exports.addGedung = async (req, res) => {
  const { nama, jumlah_lantai, jumlah_kamar, kasur_per_kamar, penanggung_jawab } = req.body;
  try {
    await pool.query(
      "INSERT INTO gedung (nama, jumlah_lantai, jumlah_kamar, kasur_per_kamar, penanggung_jawab) VALUES (?, ?, ?, ?, ?)",
      [nama, jumlah_lantai, jumlah_kamar, kasur_per_kamar, penanggung_jawab]
    );
    res.json({ message: "Gedung berhasil ditambahkan" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err });
  }
};
