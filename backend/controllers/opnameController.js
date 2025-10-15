const pool = require("../config/db");

// Ambil semua data opname
exports.getAllOpname = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT o.*, g.nama AS nama_gedung 
       FROM opname o
       JOIN gedung g ON o.gedung_id = g.id
       ORDER BY o.created_at DESC`
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err });
  }
};

// Ambil opname berdasarkan ID
exports.getOpnameById = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM opname WHERE id = ?", [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ message: "Data tidak ditemukan" });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err });
  }
};

// Tambah opname baru
exports.addOpname = async (req, res) => {
  const {
    gedung_id,
    lantai,
    jumlah_kamar,
    stok_gudang,
    total_barang,
    penanggung_jawab,
    tgl_penyerahan,
    diterima_oleh,
    tgl_dicuci,
    tgl_diserahkan,
    diserahkan_oleh,
    penerima
  } = req.body;

  const buktiFotoPenyerahan = req.files["bukti_foto_penyerahan"]
    ? "/uploads/" + req.files["bukti_foto_penyerahan"][0].filename
    : null;

  const buktiFotoSerah = req.files["bukti_foto_serah"]
    ? "/uploads/" + req.files["bukti_foto_serah"][0].filename
    : null;

  try {
    await pool.query(
      `INSERT INTO opname 
      (gedung_id, lantai, jumlah_kamar, stok_gudang, total_barang, 
       penanggung_jawab, tgl_penyerahan, diterima_oleh, bukti_foto_penyerahan, 
       tgl_dicuci, tgl_diserahkan, diserahkan_oleh, penerima, bukti_foto_serah) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        gedung_id,
        lantai,
        jumlah_kamar,
        stok_gudang,
        total_barang,
        penanggung_jawab,
        tgl_penyerahan,
        diterima_oleh,
        buktiFotoPenyerahan,
        tgl_dicuci,
        tgl_diserahkan,
        diserahkan_oleh,
        penerima,
        buktiFotoSerah
      ]
    );
    res.json({ message: "Opname berhasil ditambahkan" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err });
  }
};

// Update opname
exports.updateOpname = async (req, res) => {
  const {
    gedung_id,
    lantai,
    jumlah_kamar,
    stok_gudang,
    total_barang,
    penanggung_jawab,
    tgl_penyerahan,
    diterima_oleh,
    tgl_dicuci,
    tgl_diserahkan,
    diserahkan_oleh,
    penerima
  } = req.body;

  const buktiFotoPenyerahan = req.files["bukti_foto_penyerahan"]
    ? "/uploads/" + req.files["bukti_foto_penyerahan"][0].filename
    : null;

  const buktiFotoSerah = req.files["bukti_foto_serah"]
    ? "/uploads/" + req.files["bukti_foto_serah"][0].filename
    : null;

  try {
    await pool.query(
      `UPDATE opname SET 
        gedung_id=?, lantai=?, jumlah_kamar=?, stok_gudang=?, total_barang=?, 
        penanggung_jawab=?, tgl_penyerahan=?, diterima_oleh=?, 
        bukti_foto_penyerahan=COALESCE(?, bukti_foto_penyerahan),
        tgl_dicuci=?, tgl_diserahkan=?, diserahkan_oleh=?, penerima=?, 
        bukti_foto_serah=COALESCE(?, bukti_foto_serah)
      WHERE id=?`,
      [
        gedung_id,
        lantai,
        jumlah_kamar,
        stok_gudang,
        total_barang,
        penanggung_jawab,
        tgl_penyerahan,
        diterima_oleh,
        buktiFotoPenyerahan,
        tgl_dicuci,
        tgl_diserahkan,
        diserahkan_oleh,
        penerima,
        buktiFotoSerah,
        req.params.id
      ]
    );
    res.json({ message: "Opname berhasil diupdate" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err });
  }
};

// Hapus opname
exports.deleteOpname = async (req, res) => {
  try {
    await pool.query("DELETE FROM opname WHERE id = ?", [req.params.id]);
    res.json({ message: "Opname berhasil dihapus" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err });
  }
};
