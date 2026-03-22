const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let sensorData = {
  temperature: 28,
  humidity: 65,
  led: "OFF"
};

app.get("/", (req, res) => {
  res.send("Ashvi Backend Running");
});

app.get("/data", (req, res) => {
  res.json(sensorData);
});

app.post("/data", (req, res) => {
  sensorData = req.body;
  res.json({ message: "Data received" });
});

app.post("/led", (req, res) => {
  sensorData.led = req.body.state;
  res.json({ message: "LED " + sensorData.led });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => console.log("Server running"));
