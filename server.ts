import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("salon.db");

// Initialize DB
db.exec(`
  CREATE TABLE IF NOT EXISTS bookings (
    id TEXT PRIMARY KEY,
    serviceId TEXT,
    staffId TEXT,
    date TEXT,
    time TEXT,
    status TEXT,
    price REAL,
    userEmail TEXT
  );
  
  CREATE TABLE IF NOT EXISTS reviews (
    id TEXT PRIMARY KEY,
    userName TEXT,
    rating INTEGER,
    comment TEXT,
    date TEXT
  );
`);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/bookings", (req, res) => {
    const email = req.query.email;
    const bookings = db.prepare("SELECT * FROM bookings WHERE userEmail = ?").all(email);
    res.json(bookings);
  });

  app.post("/api/bookings", (req, res) => {
    const { id, serviceId, staffId, date, time, status, price, userEmail } = req.body;
    const stmt = db.prepare("INSERT INTO bookings (id, serviceId, staffId, date, time, status, price, userEmail) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
    stmt.run(id, serviceId, staffId, date, time, status, price, userEmail);
    res.json({ success: true });
  });

  app.get("/api/reviews", (req, res) => {
    const reviews = db.prepare("SELECT * FROM reviews ORDER BY date DESC").all();
    res.json(reviews);
  });

  app.post("/api/reviews", (req, res) => {
    const { id, userName, rating, comment, date } = req.body;
    const stmt = db.prepare("INSERT INTO reviews (id, userName, rating, comment, date) VALUES (?, ?, ?, ?, ?)");
    stmt.run(id, userName, rating, comment, date);
    res.json({ success: true });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
