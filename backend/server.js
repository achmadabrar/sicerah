const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const path = require("path");

const authRoutes = require("./routes/auth");
const gedungRoutes = require("./routes/gedung");
const opnameRoutes = require("./routes/opname");

const app = express();

app.use(cors());
app.use(bodyParser.json());

// routes
app.use("/api/auth", authRoutes);
app.use("/api/gedung", gedungRoutes);
app.use("/api/opname", opnameRoutes);
app.use("/uploads", express.static("uploads"));
app.use(express.static(path.join(__dirname, "../public")));

// start server
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
