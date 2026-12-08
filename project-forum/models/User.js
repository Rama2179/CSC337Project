const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true, trim: true },
    password: { type: String, required: true },
    avatar: { type: String, default: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Default_pfp.jpg/250px-Default_pfp.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail" }
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);