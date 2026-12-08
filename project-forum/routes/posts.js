const express = require("express");
const router = express.Router(); 
const Post = require("../models/Post"); 
require("../models/User")

//Helper if nobody is logged in 
function requireLogin(req, res, next){
    if(!req.session.userId) {
        return res.status(401).json({message: "Please log in"});
    }
    next(); //if logged in, continue
}

//GET /api/posts
router.get("/", async (req, res) => {
    try {
        const posts = await Post.find()
            .populate("author", "username avatar")
            .sort({ createdAt: -1 });
        res.json(posts);
    } catch (err) {
        console.error("GET /api/posts error:", err);
        res.status(500).json({ message: "Server error." });
    }
});

//POST /api/post
router.post("/", requireLogin, async (req, res) => {
    try {
        const createdPost = await Post.create({
            author: req.session.userId,
            text: req.body.text,
            imageUrl: req.body.imageUrl
        });
        res.status(201).json(createdPost);
    } catch (err) {
        res.status(400).json({ message: "Could not create post." });
    }
});

//POST /api/posts/id/like
router.post("/:id/like", requireLogin, async (req, res) => {
    try {
        const targetPost = await Post.findById(req.params.id);
        if (!targetPost) return res.status(404).json({ message: "Post not found." });

        const userId = req.session.userId;
        const index = targetPost.likes.findIndex(id => id.toString() === userId.toString());

        if (index === -1) {
            targetPost.likes.push(userId); //add like
        } else {
            targetPost.likes.splice(index, 1); //remove like
        }
        await targetPost.save();
        res.json({ liked: index === -1, likeCount: targetPost.likes.length });
    } catch (err) {
        res.status(400).json({ message: "Could not like the post." });
    }
});
module.exports = router; 
