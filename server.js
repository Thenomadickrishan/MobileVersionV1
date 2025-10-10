const express = require("express");
const session = require("express-session");
const path = require("path");
const app = express();

app.use(express.urlencoded({ extended: true }));

// Session setup: 12 hours auto-logout
app.use(session({
  secret: "your-very-secret-key", // Change this to a random string!
  resave: false,
  saveUninitialized: true,
  cookie: { maxAge: 12 * 60 * 60 * 1000 } // 12 hours in milliseconds
}));

// Set your password here (only on server, never in HTML)
const PASSWORD = "Jhakrishan2411"; // Change to your password

// Serve static files (if you have CSS/JS/images in a 'public' folder)
app.use(express.static("public"));

// Show login page
app.get("/", (req, res) => {
  if (req.session.loggedIn) {
    res.redirect("/main");
  } else {
    res.sendFile(path.join(__dirname, "views", "login.html"));
  }
});

// Handle login form
app.post("/login", (req, res) => {
  const password = req.body.password;
  if (password === PASSWORD) {
    req.session.loggedIn = true;
    res.redirect("/main");
  } else {
    // Redirect back to login with error
    res.redirect("/?error=1");
  }
});

// Protected main page
app.get("/main", (req, res) => {
  if (req.session.loggedIn) {
    res.sendFile(path.join(__dirname, "views", "main.html"));
  } else {
    res.redirect("/");
  }
});

// Logout (optional, for admin/testing)
app.get("/logout", (req, res) => {
  req.session.destroy(() => {
    res.redirect("/");
  });
});

app.listen(process.env.PORT, () => {
  console.log("App is running!");
});