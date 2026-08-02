import { Router } from "express";
import users from "../data/users.mjs";
import products from "../data/users.mjs";
const router = Router();
import getUserIndexById from "../utils/middleware.js";
import { createValidator } from "../utils/validators.mjs";
import { checkSchema, validationResult, matchedData } from "express-validator";
import User from "../mongoose/schema/user.mjs";
import {hashPassword} from "../utils/helper.mjs";
import { comparePassword } from "../utils/helper.mjs";


router.get("/api/users", (req, res) => {
    console.log(req.signedCookies);
    if(req.signedCookies.user && req.signedCookies.user == "Admin"){    
    const {query: {filter,value} }= req;
    console.log(filter,value);
    if(filter && value){
        res.send(users.filter((user) => user[filter].toLowerCase().includes(value)));
    }
   
    res.send(users);
}
else{
    res.status(401).send({error: "Unauthorized"});
}
});


router.get("/api/users/:id",(req,res) => {
    const id = parseInt(req.params.id);
    if(isNaN(id)){
        return res.status(400).send({error: "Invalid user ID"});
    }
    const user = users.find((u) => u.id === id);
    if(!user){
        return res.status(404).send({error: "User not found"});
    }
    res.send(user);
})



router.post('/api/users',checkSchema(createValidator), async (req,res) => {
    const result = validationResult(req);
    if(!result.isEmpty()){
        return res.status(400).json({errors: result.array()});
    }
    console.log(req.body);
    const body = matchedData(req);
    body.password = await hashPassword(body.password);
    try {
        const newUser = new User(body);
        const savedUser = await newUser.save();
        res.status(201).send(savedUser);
    } catch (error) {
        console.error(error);
        res.status(500).send({ error: "Failed to save user" });
    }
})

router.put('/api/users/:id', getUserIndexById, (req, res) => {
    const userIndex = req.userIndex;
    const id = parseInt(req.params.id);
    const { body } = req;
    users[userIndex] = {id: id,...body };
    res.send(users[userIndex]);
})


router.patch('/api/users/:id', getUserIndexById, (req, res) => {
    const userIndex = req.userIndex;
    const { body } = req;
    users[userIndex] = { ...users[userIndex], ...body };
    res.send(users[userIndex]);
});

router.delete('/api/users/:id', getUserIndexById, (req, res) => {
    const userIndex = req.userIndex;
    const deletedUser = users.splice(userIndex, 1);
    res.send(users);
});

export  default router;