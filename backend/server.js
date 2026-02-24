// backend/server.js

const express = require("express");
// const cors = require("cors"); // Enable if needed

const app = express();

// Parse requests of content-type - application/json
app.use(express.json());

// Parse requests of content-type - application/x-www-form-urlencoded
app.use(express.urlencoded({ extended: true }));

// Import models
const db = require("./app/models");

// Connect to MongoDB
db.mongoose
  .connect(db.url, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  })
  .then(() => {
    console.log("Connected to the database!");
  })
  .catch(err => {
    console.error("Cannot connect to the database!", err);
    process.exit(); // Exit container if DB is not reachable
  });

// Simple route
app.get("/", (req, res) => {
  res.json({ message: "Welcome to Test application." });
});

// Import routes
require("./app/routes/turorial.routes")(app);

// Set port, listen for requests
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
});
