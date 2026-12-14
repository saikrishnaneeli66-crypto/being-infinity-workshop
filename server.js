
var express = require("express");
var app = express();

var port = process.env.PORT || 5500;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("frontend"));

var nextId = 3;

var users = [
    {
        id: 1,
        name: "John Doe",
        gender: "Male",
        image: "john.png"
    },
    {
        id: 2,
        name: "Jane Doe",
        gender: "Female",
        image: "jane.png"
    }
];

// Find user index
function findIndex(id) {
    for (var i = 0; i < users.length; i++) {
        if (users[i].id === id) {
            return i;
        }
    }
    return -1;
}

// GET all users
app.get("/api/users", function(req, res) {
    return res.status(200).json(users);
});

app.get("/api/users/randomUser",function(req,res){
    if(users.length === 0){
        return res.status(404).json({
            message: "No users available"
        });
    }
    var randomIndex = Math.floor(Math.random() * users.length);
    return res.status(200).json(users[randomIndex]);
});

// GET user by ID
app.get("/api/users/:id", function(req, res) {
    var id = Number(req.params.id);
    var index = findIndex(id);

    if (index === -1) {
        return res.status(404).json({
            message: "User not found with id: " + id
        });
    }

    return res.status(200).json(users[index]);
});

// POST create a user
app.post("/api/users", function(req, res) {

    if (!req.body || !req.body.name || !req.body.gender) {
        return res.status(400).json({
            message: "Name and gender are required"
        });
    }

    var newUser = {
        id: nextId++,
        name: req.body.name,
        gender: req.body.gender,
        image: req.body.image || ""
    };

    users.push(newUser);

    return res.status(201).json({
        message: "User created successfully",
        createdUser: newUser
    });
});

// PATCH update a user
app.patch("/api/users/:id", function(req, res) {
    var id = Number(req.params.id);
    var index = findIndex(id);

    if (index === -1) {
        return res.status(404).json({
            message: "User not found with id: " + id
        });
    }

    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({
            message: "Provide at least one field to update"
        });
    }

    if (req.body.name !== undefined) {
        users[index].name = req.body.name;
    }

    if (req.body.gender !== undefined) {
        users[index].gender = req.body.gender;
    }

    if (req.body.image !== undefined) {
        users[index].image = req.body.image;
    }

    return res.status(200).json({
        message: "User updated successfully",
        updatedUser: users[index]
    });
});

app.delete("/api/users/:id", function(req, res) {
    var id = Number(req.params.id);
    var index = findIndex(id);

    if (index === -1) {
        return res.status(404).json({
            message: "User not found with id: " + id
        });
    }
    var deletedUser = users[index];
    users.splice(index, 1);

    return res.status(200).json({
        message: "User deleted successfully",
        deletedUser: deletedUser
    });
});



// Start server
app.listen(port, function() {
    console.log("Server running at http://localhost:" + port);
});
