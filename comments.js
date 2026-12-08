const express = require("express"); 
const router = express.Router(); 
const Comment = require("../models/Comment");

//GET /api/comments/postId
router.get("/postId", async (req, res) => {
    if (!req.session.userId) {
        return res.status(401).json({message: "Please log in."});
    } try {
        const comment = await Comment.create({
            post: req.params.postId, 
            author: req.session.userId, 
            text: req.body.text
        });
        res.status(201).json(commnet);
    } catch (err) {
        res.status(400).json({message: "Could not add comment."}); 
    }
});

//POST /api/comments/postId
router.post("/postId", async (req, res) => {
    if (!req.session.userId) {
        return res.status(401).json({message: "Please log in."});
    }
    try {
        const comment = await Comment.create({
            post: req.params.postId, 
            author: req.session.userId, 
            text: req.body.text
        });
        res.status(201).json(comment);
    } catch (err) {
        res.status(400).json({message: "Could not add comment."});
    }
});

module.exports = router; 
