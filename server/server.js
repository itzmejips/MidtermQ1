const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/readhalls", (req, res) => {
  fs.readFile("venue.json", "utf8", (err, data) => {
    if (err) return res.status(500).send("Error reading file");

    const halls = JSON.parse(data);
    res.json(halls);
  });
});

app.post("/createhall", (req, res) => {
  const newHall = req.body;

  fs.readFile("venue.json", "utf8", (err, data) => {
    if (err) return res.status(500).send("Error reading file");

    const halls = JSON.parse(data);

    let newId = 0;
    if (halls.length > 0) {
      newId = halls[halls.length - 1].id + 1;
    }

    newHall.id = newId;
    halls.push(newHall);

    fs.writeFile("venue.json", JSON.stringify(halls, null, 2), (err) => {
      if (err) return res.status(500).send("Error writing file");

      res.send("Hall Added!");
    });
  });
});

app.put("/updatehalls/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const updatedHall = req.body;

  fs.readFile("venue.json", "utf8", (err, data) => {
    if (err) return res.status(500).send("Error reading file");

    const halls = JSON.parse(data);

    const index = halls.findIndex((hall) => hall.id === id);

    if (index === -1) {
      return res.status(404).send("Hall not found");
    }

    halls[index].name = updatedHall.name;
    halls[index].capacity = updatedHall.capacity;
    halls[index].location = updatedHall.location;
    halls[index].price = updatedHall.price;
    halls[index].id = id;

    fs.writeFile("venue.json", JSON.stringify(halls, null, 2), (err) => {
      if (err) return res.status(500).send("Error writing file");

      res.send("Hall Updated!");
    });
  });
});

app.delete("/deletehalls/:id", (req, res) => {
  const id = parseInt(req.params.id);

  fs.readFile("venue.json", "utf8", (err, data) => {
    if (err) return res.status(500).send("Error reading file");

    const halls = JSON.parse(data);

    const index = halls.findIndex(
      (hall) => parseInt(hall.id) === id
    );

    if (index === -1) {
      return res.status(404).send("Hall not found");
    }

    halls.splice(index, 1);

    fs.writeFile("venue.json", JSON.stringify(halls, null, 2), (err) => {
      if (err) return res.status(500).send("Error writing file");

      res.send("Hall Deleted!");
    });
  });
});

const port = 1337;
app.listen(port, () => {
  console.log(`Server running on ${port}`);
});