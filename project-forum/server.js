const express = require('express'); 
const mongoose = require('mongoose');
const session = require('express-session'); 
const path = require('path');
const app = express(); 

// Connect to MongoDB
mongoose.connect("mongodb://localhost:27017/forumapp")
    .then(() => {
        console.log("MongoDB Connected");

        // --- Middleware ---
        app.use(express.json());
        app.use(express.urlencoded({ extended: true })); 
        app.use(express.static(path.join(__dirname, "public"))); // Adjust to "../public" if server.js is in a backend folder

        // --- Session ---
        app.use(session({
            secret: "forum_key", 
            resave: false, 
            saveUninitialized: false, 
            cookie: { maxAge: 1000 * 60 * 60 } // 1 hour
        }));

        // --- Routes --- 
        // Pass the native MongoDB database instance to userRoutes
        app.use("/api/users", require("./routes/userRoutes.js")(mongoose.connection.db)); 
        app.use("/api/posts", require("./routes/posts.js")); 
        app.use("/api/comments", require("./routes/comments.js")); 

        // --- Home ---
        app.get("/", (req, res) => {
            res.sendFile(path.join(__dirname, "public", "Home.html"));
        });

        // --- Start Server ---
        app.listen(8080, () => {
            console.log("Server running on http://localhost:8080");
        });
    })
    .catch(err => console.error(err));