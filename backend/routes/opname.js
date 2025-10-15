const express = require("express");
const upload = require("../config/upload");
const {
  getAllOpname,
  getOpnameById,
  addOpname,
  updateOpname,
  deleteOpname
} = require("../controllers/opnameController");

const router = express.Router();

// GET semua data opname
router.get("/", getAllOpname);

// GET opname by id
router.get("/:id", getOpnameById);

// Tambah opname + upload gambar
router.post(
  "/",
  upload.fields([
    { name: "bukti_foto_penyerahan", maxCount: 1 },
    { name: "bukti_foto_serah", maxCount: 1 }
  ]),
  addOpname
);

// Update opname + upload gambar
router.put(
  "/:id",
  upload.fields([
    { name: "bukti_foto_penyerahan", maxCount: 1 },
    { name: "bukti_foto_serah", maxCount: 1 }
  ]),
  updateOpname
);

// Hapus data opname
router.delete("/:id", deleteOpname);

module.exports = router;
