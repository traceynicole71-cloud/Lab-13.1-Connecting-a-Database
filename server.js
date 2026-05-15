const express = require("express");
const app = express();
require("dotenv").config();
const { MongoClient } = require("mongodb");

const PORT = process.env.PORT || 1738;
const uri = process.env.MONGO_URI;

const client = new MongoClient(uri);

app.get("/", (req, res)=>{
    res.send("Successfully connected to the database!")
});

async function mongoDbConnection() {
    try {
        await client.connect();
        console.log("Successfully connected to the database!");

        const db = client.db("test");
        console.log(`Connected to the ${db.databaseName} database`);
    } catch (error) {
        console.error("Failed to connect to the database:", error);
    }
}

mongoDbConnection();

app.listen(PORT, ()=>{
    console.log(`Server running on: http://localhost:${PORT}`);
});