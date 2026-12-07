const express = require('express'); 
const mongoose = require('mongoose');
const session = require('express-session'); 
const path = require('path');
const app = express(); 

mongoose.connect("mongodb://localhost:27017/forumapp")
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.error(err));

app.use(express.json());
app.use(express.urlencoded({extended: true})); 
app.use(session({

    secret: "forum_key", 
    resave:false, 
    saveUnitialized: false, 
    cookie: {maxAge: 1000 * 60 * 60}
}));

//--- Middleware (runs request) ---
app.use(express.json()); //Reads fetch
app.use(express.urlencoded({extended:true})); //Reads HTML forms 
app.use(express.static(path.join(__dirname, "../public"))); //Reads files in public 

//Session to use req.sesison
app.use(session({
    secret:"forum-key", 
    resave: false, 
    saveUnitialized: false, 
    cookies: {maxAge: 1000 * 60 * 60} //Sesion last 1 hour\
}));

//--- Routes - one per module --- 
app.use("/api/users", require("./routes/userRoutes.js")); //user system
app.use("/api/posts", require("./routes/posts.js")); //posts and likes 
app.use("/api/comments", require("./routes/comments.js")); //comments

//--- Home ---
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../public", "Home.html"));
});

//--- Start Server---
app.listen(8080, () => {
    console.log("Server running on http://localhost:8080");
});