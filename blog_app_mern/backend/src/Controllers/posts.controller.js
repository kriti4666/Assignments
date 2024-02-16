const PostsModel = require("../models/posts.model")

const getPost = async(req, res) => {
    const posts = await PostsModel.find();
    return res.status(200).send(posts)

}

const createPost = (req, res) => {
    const {title, description, image, username, categories} = req.body;
    

}