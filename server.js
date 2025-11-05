const express = require("express");
const { MongoClient, ObjectId } = require("mongodb");
require("dotenv").config(); // Load .env variables

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// MongoDB Connection
const uri = process.env.MONGO_URI;

// Modern MongoClient with server API config
const client = new MongoClient(uri, {
  serverApi: {
    version: "1",
    strict: true,
    deprecationErrors: true,
  },
});

let consultations;

// Connect to DB
async function connectDB() {
  try {
    await client.connect();
    const db = client.db("consultationDB"); // database name
    consultations = db.collection("consultations"); // collection name
    console.log("✅ Connected to MongoDB successfully");
  } catch (err) {
    console.error("❌ MongoDB Connection Failed:", err);
  }
}
connectDB();

// Insert Record
app.post("/add", async (req, res) => {
  await consultations.insertOne(req.body);
  res.redirect("/");
});

// Fetch Records
app.get("/data", async (req, res) => {
  const data = await consultations.find().toArray();
  res.json(data);
});

// Delete Record
app.get("/delete/:id", async (req, res) => {
  await consultations.deleteOne({ _id: new ObjectId(req.params.id) });
  res.redirect("/");
});

app.listen(3000, () => console.log("🚀 Server Running on http://localhost:3000"));
