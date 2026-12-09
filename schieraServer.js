const express = require("express");

const app = express();
const PORT = 3000;

const fruits = [
    {name: "banana", color: "yellow", price: 20},
    {name: "grapes", color: "green", price: 50},
    {name: "watermelon", color: "green", price: 50},
    {name: "mango", color: "yellow", price: 30},
    {name: "apple", color: "red", price: 30}
];

app.get("/", (req, res) => {
    res.send("Welcome to Emmanuel's Farm");
});

app.get("/fruits", (req, res) => {
    const name = req.query.name;
    const color = req.query.color;
    const price = req.query.price;

    console.log("Name Query Parameter:", name);
    console.log("Color Query Parameter:", color);
    console.log("Price Query Parameter:", price);


    if (name){
        const filteredFruits = fruits.filter((f) => f.name === name.toLowerCase());
        return res.json(filteredFruits);
    }

    if (color){
        const filteredFruits = fruits.filter((f) => f.color === color.toLowerCase());
        return res.json(filteredFruits);
    }

    if (price){
        const filteredFruits = fruits.filter((f) => f.price === Number(price));
        return res.json(filteredFruits);
    }

    res.json(filteredFruits);
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});