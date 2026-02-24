const mongoose = require("mongoose");
mongoose.Promise = global.Promise;

// Use environment variable if set, else fallback to dbConfig.url
const dbConfig = require("../config/db.config.js");
const mongoUrl = process.env.MONGO_URL || dbConfig.url;

const db = {};
db.mongoose = mongoose;
db.url = mongoUrl;
db.tutorials = require("./tutorial.model.js")(mongoose); // keep as is

// Connect to MongoDB
mongoose.connect(mongoUrl, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => {
  console.log("Connected to the database!");
})
.catch(err => {
  console.error("Cannot connect to the database!", err);
  process.exit(1); // exit code 1 for failure
});

module.exports = db;