const express = require("express");
const { getGedung, addGedung } = require("../controllers/gedungController");
const router = express.Router();

router.get("/", getGedung);
router.post("/", addGedung);

module.exports = router;
