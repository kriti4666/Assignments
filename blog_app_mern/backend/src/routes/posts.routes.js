const express = require("express");

const postsRoute = express.Router();

postsRoute.get("" );
postsRoute.post("/create" );
postsRoute.put("/edit/:postId" );
postsRoute.delete("/delete/:postId");



module.exports = {
    postsRoute
};