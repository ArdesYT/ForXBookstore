const express = require("express");
const session = require("express-session");
const { DatabaseSync } = require("node:sqlite");
const { join } = require("node:path");

const app = express();
app.use(
  session({
    secret: process.env.SESSION_SECRET || "default_secret",
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false }, // Set to true if using HTTPS
  }),
);

app.use(express.json());

const db = new DatabaseSync(join(__dirname, "../db/forx_bookstore.db"));

app.get("/", (req, res) => {
  if (req.session.userId) {
    return res.redirect("/dashboard");
  }
  res.sendFile(join(__dirname, "../index.html"));
});

app.use("/js", express.static(join(__dirname, "../js")));

app.get("/api/proba", (req, res) => {
  const eredmeny = db.prepare("select 1 as ok").get();
  res.json(eredmeny);
});

app.post("/login", (req, res) => {
  try {
    const { email, password } = req.body;
    const user = "a@a.a";
    const pass = "a";

    if (user === email && pass === password) {
      req.session.regenerate((err) => {
        if (err) {
          console.error("Error regenerating session:", err);
          return res.status(500).json({
            success: false,
            message: "Szerverhiba a bejelentkezés során",
          });
        }
        req.session.userId = 1;
        req.session.save((err) => {
          if (err) {
            console.error("Error saving session:", err);
            return res.status(500).json({
              success: false,
              message: "Szerverhiba a bejelentkezés során",
            });
          }
          res.json({ success: true });
        });
      });
    } else {
      res
        .status(401)
        .json({ success: false, message: "Hibás felhasználónév vagy jelszó" });
    }
  } catch (error) {
    console.error("Error during login:", error);
    res
      .status(500)
      .json({ success: false, message: "Szerverhiba a bejelentkezés során" });
  }
});

app.get("/dashboard", (req, res) => {
  if (!req.session.userId) {
    return res.redirect("/");
  }
  res.sendFile(join(__dirname, "../dashboard.html"));
});

app.get("/api/books/:id", (req, res) => {
  const bookID = req.params.id;
  const bookDetails = db
    .prepare("SELECT * FROM books WHERE id = ?")
    .get(bookID);

  if (bookDetails) {
    res.json(bookDetails);
  } else {
    res.status(404).send("Könyv nem található");
  }
});

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
