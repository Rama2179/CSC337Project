const express = require("express");
const router = express.Router(); 
const post = require("../models/Post"); 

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
        const post = await. Post.find().populate("author", "username")
                .sort({createdAt: -1});
            res.json(post);
    } catch (err) {
        res.status(500).json({message: "Server error."});
    }
});

//POST /api/post
router.post("/", requireLogin, async (req, res) => {
    try {
        const post = await Post.create({
            author: req.session.userId, 
            text: req.body.text, 
            imageUrl: req.body.imageUrl
        });
        res.status(201).json(post);
    } catch (err) {
        res.status(400).json({message: "Could not create post."});
    }
});

//POST /api/posts/id/like
router.post("/id/like", requireLogin, async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) return res.status(404).json({message: "Post not found."});

        const userId = req.session.userId; 
        const index = post.likes.findIndex(id => id.toString() == userId);

        if (index === -1) {
            post.likes.push(userId); //add like 
        } else {
            post.like.splice(index, 1); //remove like 
        }
        await post.save(); 
        res.json({liked: index === -1, likeCount: post.like.length});
    } catch (err) {
        res.status(400).json({message: "Could not like the post."});
    }
});
module.exports = router; 
