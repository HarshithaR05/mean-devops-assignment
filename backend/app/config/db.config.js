// backend/app/config/db.config.js

module.exports = {
  // Use environment variable if passed, otherwise default to Mongo container hostname
  url: process.env.MONGO_URL || "mongodb://mean-devops-assignment_mongo_1:27017/yourDBName"
};
