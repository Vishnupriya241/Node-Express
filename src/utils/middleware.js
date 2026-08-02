import express from "express";
import users from "../data/users.mjs";
import products from "../data/users.mjs";



const getUserIndexById = (req, res, next) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
        return res.status(400).send({ error: "Invalid user ID" });
    }   
    const userIndex = users.findIndex((user) => user.id === id);
    if (userIndex === -1) {
        return res.status(404).send({ error: "User not found" });
    }
    req.userIndex = userIndex;
    next();
};

export default getUserIndexById;
