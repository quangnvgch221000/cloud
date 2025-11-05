const express = require("express");
const cors = require("cors");
const app = express();
const studentRoutes = require("./routes/students");

app.use(cors());
app.use(express.json());
app.use("/api", studentRoutes);

app.get("/", (req, res) => {
  res.send("Backend is working — use /api/students to test");
});

const PORT = 3000;
app.listen(PORT, () => console.log("Server running at http://localhost:" + PORT));
