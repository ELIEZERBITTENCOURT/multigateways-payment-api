const router = require("express").Router()

const controller = require("./product.controller")
const auth = require("../../middlewares/auth.middleware")
const role = require("../../middlewares/role.middleware")

router.post("/", auth, role("ADMIN", "MANAGER", "FINANCE"), controller.create)

router.get("/", controller.list)

module.exports = router