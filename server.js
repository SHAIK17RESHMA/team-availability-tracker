const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const FILE = "users.json";

// Get Users
app.get("/users", (req, res) => {
    const users = JSON.parse(fs.readFileSync(FILE));
    res.json(users);
});

// Update Availability
app.put("/users/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const { available } = req.body;

    let users = JSON.parse(fs.readFileSync(FILE));

    users = users.map(user => {
        if (user.id === id) {
            user.available = available;
        }
        return user;
    });

    fs.writeFileSync(FILE, JSON.stringify(users, null, 2));

    res.json({
        message: "Availability Updated Successfully"
    });
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});