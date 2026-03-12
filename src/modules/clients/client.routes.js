const router = require("express").Router()

const controller = require("./client.controller")
const auth = require("../../middlewares/auth.middleware")

router.get("/", auth, controller.list)

router.get("/:id", auth, controller.details)

module.exports = router