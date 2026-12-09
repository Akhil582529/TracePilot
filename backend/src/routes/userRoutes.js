const express = require('express');
const router = express.Router();

let users = [];
let nextId = 1;

//Fetch all users
router.get('/', (req, res) => {
    return res.status(200).json({
        users,
        requestId : req.requestId
    })
})

//Fetching users via id
router.get('/:id', (req, res) => {
    const user = users.find(u => u.id == Number(req.params.id));
    if(!user){
        return res.status(400).json({
            message: "User not found",
            requestId :req.requestId
        });
    }

    return res.status(200).json({
        user,
        requestId : req.requestId});
})

//create a user
router.post('/', (req, res)=>{
    const {name, email} = req.body;
    if(!name || !email){
        return res.status(400).json({
            message: "Name or Email does not exist",
            requestId : req.requestId
        });
    }

    const newUser = {
        id : nextId++,
        name,
        email
    };

    users.push(newUser);
    
    return res.status(200).json({
        message: "User created Successfully",
        requestId : req.requestId
    })
})


//Update user details with id
router.put('/:id', (req, res)=>{
    const user = users.find(u => u.id == Number(req.params.id));

    if(!user){
        return res.status(400).json({
            message : "User did not find",
            requestId : req.requestId
        })
    }

    const {name, email} = req.body;
    if(!name || !email){
        return res.status(400).json({
            message: "Name and email doesn't exist",
            requestId : req.requestId
        });
    }

    user.name = name;
    user.email = email;

    return res.status(200).json({
        message: "User updated successfully",
        user,
        requestId : req.requestId
    });
});


//Delete a user using id
router.delete('/:id', (req, res)=>{
    const userIdx = users.findIndex(u => u.id == Number(req.params.id));

    if(userIdx == -1){
        return res.status(400).json({
            message : "user did not find",
            requestId : req.requestId
        });
    }

    const deletedUser = users.splice(userIdx, 1);

    return res.status(200).json({
        message: "User deleted successfully",
        user: deletedUser[0],
        requestId : req.requestId
    });
});

module.exports = router;