const express = require("express");
const app = express();

function authMiddleware(req, res, next) {
    const authHeader = req.headers['authorization']

 if (authHeader === "admin123") {
        next(); 
    } else {
        res.status(403).send("access denied");
    }
}

app.get("/", (req, res) => {
    res.send("public route");
});

app.get("/private", authMiddleware, (req, res) => {
    res.send("Welcome to private route");
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});