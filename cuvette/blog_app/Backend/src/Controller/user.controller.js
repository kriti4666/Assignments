const User = require("../model/user.Schema");

const getUser = async(req, res) => {
    const user = await User.find();
    return res.send(user);
}
const singupUser = async(req, res) => {
    try {
        const user = req.body;
        const newUser = new User(user);
        await newUser.save();

        return res.status(200).send("signup successfull")

    } catch (err) {
        return res.status(500).send("Error while signup ")
    }
}

module.exports = {singupUser, getUser};  