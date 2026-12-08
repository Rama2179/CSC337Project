# CSC337Project
Web-Dev Final Project 

This is a Node.js web application built using Express. Follow the 
steps below to install dependencies and run the project.

Runtime --- Node.js
Backend --- Express
Database --- MongoDB (local)
DB Access --- Mongoose
Session management --- express-session
Password security --- bcrypt (password hashing)
Frontend --- HTML, CSS, JavaScript

project-forum/
├── server.js    
├── package.json
├── public/                 
│   ├── Home.html
│   └── ProfilePage.html
│   └── signup.html
│   └── login.html   
├── models/
│   ├── User.js
│   ├── Post.js
│   └── Comment.js
└── routes/
    ├── userRoutes.js
    ├── posts.js
    └── comments.js

1. Make sure your files are organized like the diagram above
2. Run "npm install express mongoose express-session" in a terminal.
3. Make sure your MongoDB is active and listening on mongodb://localhost:27017/forumapp
4. To start, run "node server.js" in the terminal. 
You should get the messages "MongoDB Connected" and "Server running on http://localhost:8080"
5. Finally, navigate to http://localhost:8080

