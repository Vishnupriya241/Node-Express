import { Router } from "express";
import products from "../data/users.mjs";
import getProductIndexById from "../utils/middleware.js";
import { createValidator } from "../utils/validators.mjs";
import { checkSchema, validationResult, matchedData } from "express-validator";

const router = Router();



router.get("/api/products", (req, res) => {
    req.session.visited = true;
    console.log(req.session.id);
    const {query: {filter,value} }= req;
    console.log(filter,value);
    if(filter && value){
        res.send(products.filter((product) => product[filter].toLowerCase().includes(value)));
    }
    res.send(products);
});

router.get("/api/products/:id",(req,res) => {
    const id = parseInt(req.params.id);
    if(isNaN(id)){
        return res.status(400).send({error: "Invalid product ID"});
    }
    const product = products.find((p) => p.id === id);
    if(!product){
        return res.status(404).send({error: "Product not found"});
    }
    res.send(product);
})

export default router;