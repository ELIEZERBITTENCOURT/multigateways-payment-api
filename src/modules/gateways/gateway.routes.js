const router = require("express").Router()

const controller = require("./gateway.controller")
const auth = require("../../middlewares/auth.middleware")
const role = require("../../middlewares/role.middleware")

router.use(auth)

router.get("/", controller.list)

router.patch("/:id/activate", role("ADMIN"), controller.activate)

router.patch("/:id/priority", role("ADMIN"), controller.priority)

module.exports = router