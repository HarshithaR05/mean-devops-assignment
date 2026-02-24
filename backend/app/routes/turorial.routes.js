const db = require("../models");
const Tutorial = db.tutorials;

// Create
exports.create = (req, res) => {
  if (!req.body.title) {
    return res.status(400).send({ message: "Title cannot be empty!" });
  }

  const tutorial = new Tutorial({
    title: req.body.title,
    description: req.body.description,
    published: req.body.published || false
  });

  tutorial
    .save()
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ message: err.message }));
};

// Find all
exports.findAll = (req, res) => {
  Tutorial.find()
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ message: err.message }));
};