const express = require('express');
const router = express.Router();

let users = [];
let nextId = 1;

//Fetch all users
router.get('/', (req, res) => {
    res.status(200).json(users);
})

//Fetching users via id
router.get('/:id', (req, res) => {
    const user = users.find(u => u.id == Number(req.params.id));
    if(!user){
        return res.status(400).json({
            message: "User not found"
        });
    }

    return res.status(200).json(user);
})

//create a user
router.post('/', (req, res)=>{
    const {name, email} = req.body;
    if(!name || !email){
        return res.status(400).json({
            message: "Name or Email does not exist"
        });
    }

    const newUser = {
        id : newId++,
        name,
        email
    };

    users.push(newUser);
    
    res.status(200).json({
        message: "User created Successfully"
    })
})


//Update user details with id
router.put('/:id', (req, res)=>{
    const user = users.find(u => u.id == Number(req.params.id));

    if(!user){
        res.status(400).json({
            message : "User did not find"
        })
    }

    const {name, email} = req.body;
    if(!name || !email){
        res.status(400).json({
            message: "Name and email doesn't exist"
        });
    }

    user.name = name;
    user.email = email;

    res.status(200).json({
        message: "User updated successfully",
        user
    });
});


//Delete a user using id
router.delete('/:id', (req, res)=>{
    const userIdx = users.findIndex(u => u.id == Number(req.params.id));

    if(userIdx == -1){
        res.status(400).json({
            message : "user did not find"
        });
    }

    const deletedUser = users.splice(userIdx, 1);

    res.status(200).json({
        message: "User deleted successfully",
        user: deletedUser[0]
    });
});

module.exports = router;