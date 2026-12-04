
const express = require('express')
const app = express()

const port = process.env.PORT || 3000

// Middleware to read JSON request body
app.use(express.json());

var users = [
    {
        "id": "1",
        "name": "John Doe",
        "gender": "Male",
        "image": "john.jpeg"
    },
    {
        "id": "2",
        "name": "Jane Doe",
        "gender": "Female",
        "image": "jane.jpeg"
    }
]

var nextId = 3;

app.get("/api/users", function(req, res) {
    return res.status(200).json(users);
})

app.get("/api/users/randomUser", function(req,res) {
    if(users.length===0) {
        return res.status(404).json({"message" : "No user found"});
    }
    var randomIndex = Math.floor(Math.random() * users.length);
    return res.json(users[randomIndex]);
})

function findIndex(id) {
    for (var i = 0; i < users.length; i++) {
        if (Number(users[i].id) === id) {
            return i;
        }
    }
    return -1;
}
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

// POST new user
app.post("/api/users", function(req, res) {

    if (!req.body.name || !req.body.gender) {
        return res.status(400).json({
            message: "Name and gender are mandatory to create a new user"
        });
    }

    var newUser = {
        "id": String(nextId++),
        "name": req.body.name,
        "gender": req.body.gender,
        "image": req.body.image
    }

    users.push(newUser);

    return res.status(201).json(newUser);
})

app.patch("/api/users/:id", function(req, res){
    var id = Number(req.params.id);
    var index = findIndex(id);

    if (index === -1) {
        return res.status(404).json({
            message: "User not found with id: " + id
        });
    }

      if (req.body.name) {
        users[index].name = req.body.name;
    }

    if (req.body.gender) {
        users[index].gender = req.body.gender;
    }

    if (req.body.image) {
        users[index].image = req.body.image;
    }

    return res.status(200).json({
        message: "User updated successfully",
        user: users[index]
    });
})

app.delete("/api/users/:id", function(req, res){
    var id = Number(req.params.id);
    var index = findIndex(id);

    if (index === -1) {
        return res.status(404).json({
            message: "User not found with id: " + id
        });
    }
    var deletedUser = users[index];
    users.splice(index,1);
    return res.status(200).json({
        message: "Deleted User successfully" + deletedUser,
    });
})

// Serve frontend
app.use(express.static("frontend"))

// Start server
app.listen(port, function() {
    console.log('running at port', port)
})