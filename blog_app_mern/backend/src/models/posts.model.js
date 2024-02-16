const mongoose = require("mongoose");

const postsSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        unique: true,
    },
    description: {
        type: String,
        required: true,
    },
    image: {
        type: String,
        required: true,
    },
    username: {
        type: String,
        required: true,
    },
    categories: {
        type: Array,
        required: true,
    },
    userId: {
        type: String,
        required: true,
    },
    createdDate: {
        type: Date
    }
    

});

const PostsModel = mongoose.model("note", postsSchema);

module.exports = PostsModel;

