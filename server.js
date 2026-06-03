const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let users = [];
let balance = 0;

app.get("/", (req, res) => {
  res.json({
    message: "Sauro Bets API Running"
  });
});

app.post("/register", (req, res) => {
  const { username, password } = req.body;

  const user = {
    username,
    password,
    balance: 0
  };

  users.push(user);

  res.json({
    success: true,
    message: "User registered",
    user
  });
});

app.post("/login", (req, res) => {
  const { username, password } = req.body;

  const user = users.find(
    u => u.username === username &&
    u.password === password
  );

  if (!user) {
    return res.json({
      success: false,
      message: "Wrong login"
    });
  }

  res.json({
    success: true,
    user
  });
});

app.get("/wallet", (req, res) => {
  res.json({
    balance
  });
});

app.listen(3000, () => {
  console.log("Sauro Bets Server Running");
});
