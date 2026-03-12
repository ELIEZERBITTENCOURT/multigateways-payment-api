const router = require("express").Router()

const controller = require("./user.controller")
const auth = require("../../middlewares/auth.middleware")
const role = require("../../middlewares/role.middleware")

router.post("/", auth, role("ADMIN", "MANAGER"), controller.create)

router.get("/", auth, role("ADMIN"), controller.list)

router.delete("/:id", auth, role("ADMIN"), controller.delete)

module.exports = router