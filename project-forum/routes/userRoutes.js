const express = require('express');
const router = express.Router();

module.exports = function (db) {
    const users = db.collection('users');
    router.post('/signup', async function (req, res) {
    // POST signup
    // Creates a new user using {username, password} in req body.
    // Replies with { success: true } if the account was created successfully.
    // Replies with { success: false } 400 err if the username/password sections are blank,
    // or 409 err if the username is taken.
        const { username, password } = req.body;

        if (!username || !password || username.trim() === '' || password.trim() === '') {
            return res.status(400).json({ success: false, message: 'Username and password are required.' });
        }

        try {
            const existing = await users.findOne({ username: username });
            if (existing) {
                return res.status(409).json({ success: false, message: 'Username already taken.' });
            }

            const result = await users.insertOne({ username: username, password: password });
            req.session.userId = result.insertedId;
            req.session.username = username;
            res.json({ success: true });
        } catch (err) {
            res.status(500).json({ success: false, message: 'Server error.' });
        }
    });

    router.post('/login', async function (req, res) {
    // POST /login
    // Checks { username, password } against the users collection.
    // On a match, stores the username in the session and replies with success.
    // On no match, replies with false and 401 err.
        const { username, password } = req.body;

        try {
            const user = await users.findOne({ username: username, password: password });
            if (!user) {
                return res.status(401).json({ success: false, message: 'Invalid username or password.' });
            }

            req.session.userId = user._id;
            req.session.username = username;
            res.json({ success: true, username: username });
        } catch (err) {
            res.status(500).json({ success: false, message: 'Server error.' });
        }
    });

    router.post('/logout', function (req, res) {
    // POST /logout
    // Destroys current session and replies true.
        req.session.destroy(function () {
            res.json({ success: true });
        });
    });

    router.get('/me', function (req, res) {
    // GET /me
    // Replies { loggedIn: true, username } if currently logged into a session,
    // otherwise replies { loggedIn: false }.
        if (req.session.username) {
        res.json({
            loggedIn: true,
            username: req.session.username,
            userId: req.session.userId
        });
    } else {
        res.json({ loggedIn: false });
    }
    });

    return router;
};