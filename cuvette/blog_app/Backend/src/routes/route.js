const express = require("express");
const {singupUser} = require("../Controller/user.controller");
const {getUser} = require("../Controller/user.controller")
const router = express.Router();

router.get("/signup", getUser);
router.post("/signup", singupUser);

module.exports = router;