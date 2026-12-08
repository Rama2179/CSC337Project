const express = require("express"); 
const router = express.Router(); 
const Comment = require("../models/Comment");

function requireLogin(req, res, next) {
    if (!req.session.userId) {
        return res.status(401).json({ message: "Please log in." });
    }
    next();
}

//GET /api/comments/postId
router.get("/:postId", async (req, res) => {
    try {
        const comments = await Comment.find({ post: req.params.postId })
            .populate("author", "username avatar")
            .sort({ createdAt: 1 });
        res.json(comments);
    } catch (err) {
        res.status(400).json({ message: "Could not load comments." });
    }
});

//POST /api/comments/postId
router.post("/:postId", requireLogin, async (req, res) => {
    try {
        const comment = await Comment.create({
            post: req.params.postId,
            author: req.session.userId,
            text: req.body.text
        });
        await comment.populate("author", "username avatar");
        res.status(201).json(comment);
    } catch (err) {
        res.status(400).json({ message: "Could not add comment." });
    }
});

module.exports = router; 
